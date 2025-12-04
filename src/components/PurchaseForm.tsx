import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { initiatePurchase } from '@/lib/api';
import { compressImage, compressVideo, compressPDF } from '@/lib/fileCompression';
import { Loader2, Upload, CheckCircle, Video, StopCircle, Shield, FileText, Lock } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

// Step-based validation schemas
const step1Schema = z.object({
  premium_amount: z.string().min(1, 'Expected premium amount is required'),
  premium_frequency: z.string().min(1, 'Expected premium frequency is required'),
  tenure_years: z.string().min(1, 'Expected tenure is required'),
  policy_number: z.string().optional(),
});

const step2Schema = z.object({
  full_name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Valid phone number is required'),
});

const purchaseSchema = z.object({
  premium_amount: z.string().min(1, 'Expected premium amount is required'),
  premium_frequency: z.string().min(1, 'Expected premium frequency is required'),
  tenure_years: z.string().min(1, 'Expected tenure is required'),
  auto_renew: z.boolean(),
  policy_number: z.string().optional(),
  full_name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Valid phone number is required'),
});

type PurchaseFormData = z.infer<typeof purchaseSchema>;

interface PurchaseFormProps {
  open: boolean;
  onClose: () => void;
  productId: number;
  productName: string;
  accessToken: string;
}

export const PurchaseForm = ({ open, onClose, productId, productName, accessToken }: PurchaseFormProps) => {
  const [consentGiven, setConsentGiven] = useState(false);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [idProof, setIdProof] = useState<File | null>(null);
  const [addressProof, setAddressProof] = useState<File | null>(null);
  const [videoVerification, setVideoVerification] = useState<File | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const videoStreamRef = useRef<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { toast } = useToast();

  const { register, handleSubmit, formState: { errors }, setValue, watch, trigger } = useForm<PurchaseFormData>({
    resolver: zodResolver(purchaseSchema),
    mode: 'onChange',
    defaultValues: {
      auto_renew: true,
    },
  });

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (file: File | null) => void,
    type: 'image' | 'video' | 'pdf'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      toast({
        title: 'File too large',
        description: 'Please upload a file smaller than 10MB',
        variant: 'destructive',
      });
      return;
    }

    try {
      let compressedFile = file;
      
      // Determine file type from MIME type
      if (file.type.startsWith('image/')) {
        compressedFile = await compressImage(file);
      } else if (file.type === 'application/pdf') {
        compressedFile = await compressPDF(file);
      } else if (file.type.startsWith('video/')) {
        compressedFile = await compressVideo(file);
      } else {
        // If type can't be determined, try the provided type parameter
        if (type === 'image') {
          compressedFile = await compressImage(file);
        } else if (type === 'pdf') {
          compressedFile = await compressPDF(file);
        } else if (type === 'video') {
          compressedFile = await compressVideo(file);
        }
      }
      
      setter(compressedFile);
      if (type === 'video' || file.type.startsWith('video/')) {
        setVideoPreview(URL.createObjectURL(compressedFile));
      }
      toast({
        title: 'File uploaded',
        description: `${file.name} ready`,
      });
    } catch (error) {
      console.error('Error processing file:', error);
      toast({
        title: 'Upload failed',
        description: 'Could not process the file',
        variant: 'destructive',
      });
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 1280, height: 720 },
        audio: true
      });
      
      videoStreamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'video/webm;codecs=vp8,opus'
      });
      
      mediaRecorderRef.current = mediaRecorder;
      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const file = new File([blob], 'recorded-verification.webm', { type: 'video/webm' });
        
        try {
          const compressedFile = await compressVideo(file);
          setVideoVerification(compressedFile);
          setVideoPreview(URL.createObjectURL(compressedFile));
          
          toast({
            title: 'Recording saved',
            description: 'Video verification recorded successfully',
          });
        } catch (error) {
          toast({
            title: 'Compression failed',
            description: 'Could not compress the recorded video',
            variant: 'destructive',
          });
        }

        stream.getTracks().forEach(track => track.stop());
        videoStreamRef.current = null;
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordedChunks(chunks);

      toast({
        title: 'Recording started',
        description: 'Please show your ID proof to the camera',
      });
    } catch (error) {
      toast({
        title: 'Camera access denied',
        description: 'Please allow camera and microphone access',
        variant: 'destructive',
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const validateStep = async () => {
    let fieldsToValidate: (keyof PurchaseFormData)[] = [];
    
    if (step === 1) {
      fieldsToValidate = ['premium_amount', 'premium_frequency', 'tenure_years'];
    } else if (step === 2) {
      fieldsToValidate = ['full_name', 'email', 'phone'];
    }
    
    const isValid = await trigger(fieldsToValidate);
    return isValid;
  };

  const handleNext = async () => {
    const isValid = await validateStep();
    
    if (!isValid) {
      return;
    }
    
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const onSubmit = async (data: PurchaseFormData) => {
    if (!idProof || !addressProof || !videoVerification) {
      toast({
        title: 'Missing documents',
        description: 'Please upload all required documents',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('product_id', productId.toString());
      formData.append('premium_amount', data.premium_amount);
      formData.append('premium_frequency', data.premium_frequency);
      formData.append('tenure_years', data.tenure_years);
      formData.append('auto_renew', data.auto_renew.toString());
      if (data.policy_number) formData.append('policy_number', data.policy_number);
      formData.append('full_name', data.full_name);
      formData.append('email', data.email);
      formData.append('phone', data.phone);
      formData.append('id_proof', idProof);
      formData.append('address_proof', addressProof);
      formData.append('video_verification', videoVerification);

      await initiatePurchase(accessToken, formData);
      
      toast({
        title: 'Purchase initiated',
        description: 'Your purchase request has been submitted successfully',
      });
      onClose();
    } catch (error) {
      toast({
        title: 'Purchase failed',
        description: 'Could not initiate purchase. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="premium_amount">Expected Premium Amount (₹)</Label>
              <Input
                id="premium_amount"
                type="number"
                step="0.01"
                {...register('premium_amount')}
                className="border-primary/30"
              />
              {errors.premium_amount && (
                <p className="text-sm text-destructive">{errors.premium_amount.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="premium_frequency">Expected Premium Frequency</Label>
              <Select onValueChange={(value) => setValue('premium_frequency', value)}>
                <SelectTrigger className="border-primary/30">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MONTHLY">Monthly</SelectItem>
                  <SelectItem value="QUARTERLY">Quarterly</SelectItem>
                  <SelectItem value="HALF_YEARLY">Half Yearly</SelectItem>
                  <SelectItem value="YEARLY">Yearly</SelectItem>
                  <SelectItem value="ONE_TIME">One Time</SelectItem>
                </SelectContent>
              </Select>
              {errors.premium_frequency && (
                <p className="text-sm text-destructive">{errors.premium_frequency.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="tenure_years">Expected Tenure (Years)</Label>
              <Input
                id="tenure_years"
                type="number"
                {...register('tenure_years')}
                className="border-primary/30"
              />
              {errors.tenure_years && (
                <p className="text-sm text-destructive">{errors.tenure_years.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="policy_number">Policy Number (Optional - filled after issuance)</Label>
              <Input
                id="policy_number"
                {...register('policy_number')}
                className="border-primary/30"
                placeholder="Leave blank if not yet issued"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="full_name">Full Name</Label>
              <Input
                id="full_name"
                {...register('full_name')}
                className="border-primary/30"
              />
              {errors.full_name && (
                <p className="text-sm text-destructive">{errors.full_name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                className="border-primary/30"
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                {...register('phone')}
                className="border-primary/30"
              />
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone.message}</p>
              )}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="id_proof">ID Proof (Aadhaar/PAN)</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="id_proof"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileChange(e, setIdProof, 'pdf')}
                  className="border-primary/30"
                />
                {idProof && <CheckCircle className="h-5 w-5 text-primary" />}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address_proof">Address Proof</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="address_proof"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileChange(e, setAddressProof, 'pdf')}
                  className="border-primary/30"
                />
                {addressProof && <CheckCircle className="h-5 w-5 text-primary" />}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Video Verification (Selfie Video)</Label>
              <Tabs defaultValue="upload" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="upload">Upload Video</TabsTrigger>
                  <TabsTrigger value="record">Record Video</TabsTrigger>
                </TabsList>
                
                <TabsContent value="upload" className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Input
                      id="video_upload"
                      type="file"
                      accept="video/*"
                      onChange={(e) => handleFileChange(e, setVideoVerification, 'video')}
                      className="border-primary/30"
                    />
                    {videoVerification && <CheckCircle className="h-5 w-5 text-primary" />}
                  </div>
                  {videoPreview && (
                    <video 
                      src={videoPreview} 
                      controls 
                      className="w-full max-h-48 rounded-md border border-primary/30"
                    />
                  )}
                </TabsContent>
                
                <TabsContent value="record" className="space-y-2">
                  {!isRecording && !videoVerification && (
                    <Button
                      type="button"
                      onClick={startRecording}
                      className="w-full"
                      variant="outline"
                    >
                      <Video className="mr-2 h-4 w-4" />
                      Start Recording
                    </Button>
                  )}
                  
                  {isRecording && (
                    <>
                      <video
                        ref={videoRef}
                        autoPlay
                        muted
                        className="w-full max-h-48 rounded-md border-2 border-primary"
                      />
                      <Button
                        type="button"
                        onClick={stopRecording}
                        className="w-full"
                        variant="destructive"
                      >
                        <StopCircle className="mr-2 h-4 w-4" />
                        Stop Recording
                      </Button>
                    </>
                  )}
                  
                  {videoVerification && videoPreview && !isRecording && (
                    <div className="space-y-2">
                      <video 
                        src={videoPreview} 
                        controls 
                        className="w-full max-h-48 rounded-md border border-primary/30"
                      />
                      <Button
                        type="button"
                        onClick={() => {
                          setVideoVerification(null);
                          setVideoPreview(null);
                        }}
                        variant="outline"
                        className="w-full"
                      >
                        Record Again
                      </Button>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
              
              <p className="text-xs text-muted-foreground">
                Record a short video holding your ID proof clearly visible
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const { t } = useTranslation();
  const [purchaseConsents, setPurchaseConsents] = useState({
    dataCollection: false,
    termsConditions: false,
    privacyPolicy: false,
  });

  const allConsentRequired = purchaseConsents.dataCollection && purchaseConsents.termsConditions && purchaseConsents.privacyPolicy;

  const handleConsentChange = (key: keyof typeof purchaseConsents, checked: boolean) => {
    setPurchaseConsents(prev => ({ ...prev, [key]: checked }));
  };

  const consentItems = [
    {
      key: 'dataCollection',
      icon: <FileText className="h-5 w-5 text-primary" />,
      title: t('consent.purchaseDataTitle'),
      description: t('consent.purchaseDataDesc'),
    },
    {
      key: 'termsConditions',
      icon: <Shield className="h-5 w-5 text-primary" />,
      title: t('consent.purchaseTermsTitle'),
      description: t('consent.purchaseTermsDesc'),
    },
    {
      key: 'privacyPolicy',
      icon: <Lock className="h-5 w-5 text-primary" />,
      title: t('consent.kycConsentTitle'),
      description: t('consent.kycConsentDesc'),
    },
  ];

  const renderConsentForm = () => (
    <div className="space-y-4">
      <div className="text-center space-y-2 mb-4">
        <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <p className="text-sm text-muted-foreground">
          {t('consent.purchaseSubtitle', { productName })}
        </p>
      </div>
      <ScrollArea className="h-[250px] pr-4">
        <div className="space-y-3">
          {consentItems.map((item) => (
            <div
              key={item.key}
              className="flex items-start space-x-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
            >
              <Checkbox
                id={`purchase-${item.key}`}
                checked={purchaseConsents[item.key as keyof typeof purchaseConsents]}
                onCheckedChange={(checked) => 
                  handleConsentChange(item.key as keyof typeof purchaseConsents, checked as boolean)
                }
                className="mt-1 h-5 w-5"
              />
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  {item.icon}
                  <label
                    htmlFor={`purchase-${item.key}`}
                    className="text-sm font-medium cursor-pointer"
                  >
                    {item.title}
                    <span className="text-destructive ml-1">*</span>
                  </label>
                </div>
                <p className="text-xs text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      <p className="text-xs text-muted-foreground text-center">
        {t('consent.requiredNote')}
      </p>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {!consentGiven ? t('consent.purchaseTitle') : `Purchase ${productName}`}
          </DialogTitle>
        </DialogHeader>

        {!consentGiven ? (
          <div className="space-y-4">
            {renderConsentForm()}
            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                {t('consent.decline')}
              </Button>
              <Button
                onClick={() => setConsentGiven(true)}
                disabled={!allConsentRequired}
                className="flex-1"
              >
                {t('consent.accept')}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Step {step} of {totalSteps}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {renderStep()}

              <div className="flex gap-3 pt-4">
                {step > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(step - 1)}
                    className="flex-1"
                  >
                    Back
                  </Button>
                )}
                
                {step < totalSteps ? (
                  <Button
                    type="button"
                    onClick={handleNext}
                    className="flex-1"
                  >
                    Next
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={loading}
                    className="flex-1"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      'Submit Purchase'
                    )}
                  </Button>
                )}
              </div>
            </form>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};