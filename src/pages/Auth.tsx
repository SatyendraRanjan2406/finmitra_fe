import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { sendOTP, verifyOTP, loginWithFace, enrollFace } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { LanguageSelector } from '@/components/LanguageSelector';
import { FaceCapture } from '@/components/FaceCapture';
import { ScanFace, Phone, UserPlus } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const COUNTRY_CODES = [
  { code: '+91', country: 'India' },
  { code: '+44', country: 'UK' },
];

type AuthMode = 'phone' | 'face' | 'enroll';

const Auth = () => {
  const [authMode, setAuthMode] = useState<AuthMode>('phone');
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showEnrollment, setShowEnrollment] = useState(false);
  const [tempToken, setTempToken] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useTranslation();

  const getFullPhoneNumber = () => `${countryCode}${phoneNumber}`;

  const validatePhoneNumber = (phone: string): boolean => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
  };

  const handleLoginSuccess = (data: any) => {
    const isOnboardingComplete = 
      data.onboarding?.is_completed === true || 
      data.onboarding?.progress_percentage === 100 ||
      (data.onboarding?.completed_count === data.onboarding?.total_steps && data.onboarding?.completed_count > 0);
    
    const needsQuestionnaire = !isOnboardingComplete;
    
    login(data.access, data.refresh, data.user, needsQuestionnaire);
    toast({ 
      title: t('auth.success'), 
      description: t('auth.loginSuccess')
    });

    if (isOnboardingComplete) {
      navigate('/dashboard');
    } else {
      const nextStep = data.onboarding?.next_step || data.onboarding?.current_step;
      if (nextStep) {
        navigate(`/questionnaire?step=${nextStep}`);
      } else {
        navigate('/questionnaire?step=personal_demographic');
      }
    }
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validatePhoneNumber(phoneNumber)) {
      toast({ 
        title: t('auth.invalidPhone'), 
        description: t('auth.phoneFormat'),
        variant: 'destructive' 
      });
      return;
    }
    
    setLoading(true);
    try {
      await sendOTP(getFullPhoneNumber());
      setOtpSent(true);
      toast({ 
        title: t('auth.otpSentTitle'), 
        description: t('auth.otpSentDescription')
      });
    } catch (error) {
      toast({ 
        title: t('auth.error'), 
        description: t('auth.otpSendFailed'), 
        variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (otpCode.length !== 6) {
      toast({ 
        title: t('auth.error'), 
        description: t('auth.otpLength'),
        variant: 'destructive' 
      });
      return;
    }
    
    setLoading(true);
    try {
      const data = await verifyOTP(getFullPhoneNumber(), otpCode);
      if (data.access && data.refresh && data.user) {
        // Check if face is already enrolled using has_face_enrollment flag
        if (data.has_face_enrollment === false) {
          // Show face enrollment option
          setTempToken(data.access);
          setShowEnrollment(true);
          // Store data temporarily for later login
          localStorage.setItem('temp_login_data', JSON.stringify(data));
        } else {
          handleLoginSuccess(data);
        }
      } else {
        toast({ 
          title: t('auth.error'), 
          description: t('auth.invalidOTP'), 
          variant: 'destructive' 
        });
      }
    } catch (error: any) {
      let errorMessage = t('auth.verifyFailed');
      if (error?.otp_code) {
        errorMessage = error.otp_code[0];
      } else if (error?.detail) {
        errorMessage = error.detail;
      }
      toast({ 
        title: t('auth.error'), 
        description: errorMessage, 
        variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFaceLogin = async (imageBlob: Blob) => {
    setLoading(true);
    try {
      const data = await loginWithFace(imageBlob);
      if (data.access && data.refresh && data.user) {
        handleLoginSuccess(data);
      } else {
        toast({ 
          title: t('auth.error'), 
          description: t('auth.faceNotRecognized'), 
          variant: 'destructive' 
        });
      }
    } catch (error: any) {
      toast({ 
        title: t('auth.error'), 
        description: error?.detail || t('auth.faceLoginFailed'), 
        variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFaceEnrollment = async (imageBlob: Blob) => {
    if (!tempToken) return;
    
    setLoading(true);
    try {
      const fullPhoneNumber = `${countryCode}${phoneNumber}`;
      await enrollFace(tempToken, imageBlob, fullPhoneNumber);
      toast({ 
        title: t('auth.success'), 
        description: t('auth.enrollSuccess')
      });
      
      // Complete login with stored data
      const storedData = localStorage.getItem('temp_login_data');
      if (storedData) {
        const data = JSON.parse(storedData);
        localStorage.removeItem('temp_login_data');
        handleLoginSuccess(data);
      }
    } catch (error: any) {
      toast({ 
        title: t('auth.error'), 
        description: error?.detail || t('auth.enrollFailed'), 
        variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }
  };

  const skipEnrollment = () => {
    const storedData = localStorage.getItem('temp_login_data');
    if (storedData) {
      const data = JSON.parse(storedData);
      localStorage.removeItem('temp_login_data');
      handleLoginSuccess(data);
    }
  };

  // Face Enrollment Screen
  if (showEnrollment) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4 sm:p-6">
        <div className="absolute top-4 right-4">
          <LanguageSelector />
        </div>
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-2 px-4 py-6 sm:px-6 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2">
              <UserPlus className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl sm:text-3xl">{t('auth.enrollFace')}</CardTitle>
            <CardDescription className="text-base">{t('auth.enrollFaceDescription')}</CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6 space-y-4">
            <FaceCapture
              onCapture={handleFaceEnrollment}
              onCancel={skipEnrollment}
              loading={loading}
              buttonText={loading ? t('auth.enrolling') : t('auth.enrollFace')}
            />
            <Button
              variant="ghost"
              className="w-full"
              onClick={skipEnrollment}
            >
              {t('auth.skipEnrollment')}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Face Login Screen
  if (authMode === 'face') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4 sm:p-6">
        <div className="absolute top-4 right-4">
          <LanguageSelector />
        </div>
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-2 px-4 py-6 sm:px-6 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2">
              <ScanFace className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl sm:text-3xl">{t('auth.faceLogin')}</CardTitle>
            <CardDescription className="text-base">{t('auth.faceLoginDescription')}</CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            <FaceCapture
              onCapture={handleFaceLogin}
              onCancel={() => setAuthMode('phone')}
              loading={loading}
            />
          </CardContent>
        </Card>
      </div>
    );
  }

  // Phone/OTP Login Screen
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 sm:p-6">
      <div className="absolute top-4 right-4">
        <LanguageSelector />
      </div>
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2 px-4 py-6 sm:px-6">
          <CardTitle className="text-2xl sm:text-3xl">{t('auth.welcomeBack')}</CardTitle>
          <CardDescription className="text-base">{t('auth.signInDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="px-4 sm:px-6">
          {!otpSent ? (
            <form onSubmit={handleSendOTP} className="space-y-4">
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Select value={countryCode} onValueChange={setCountryCode}>
                    <SelectTrigger className="w-24 h-12">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {COUNTRY_CODES.map((cc) => (
                        <SelectItem key={cc.code} value={cc.code}>
                          {cc.code}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    type="tel"
                    placeholder={t('auth.enterPhone')}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    required
                    maxLength={10}
                    className="h-12 text-base flex-1"
                  />
                </div>
                <p className="text-xs text-muted-foreground">{t('auth.phoneHint')}</p>
              </div>
              <Button type="submit" className="w-full h-12 text-base" disabled={loading}>
                <Phone className="mr-2 h-4 w-4" />
                {loading ? t('auth.sending') : t('auth.sendOTP')}
              </Button>
              
              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    {t('auth.orLoginWith')}
                  </span>
                </div>
              </div>
              
              <Button
                type="button"
                variant="outline"
                className="w-full h-12 text-base"
                onClick={() => setAuthMode('face')}
              >
                <ScanFace className="mr-2 h-5 w-5" />
                {t('auth.faceLogin')}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <div className="space-y-2">
                <Input
                  type="text"
                  placeholder={t('auth.enterOTP')}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  required
                  maxLength={6}
                  className="h-12 text-base text-center tracking-widest"
                />
              </div>
              <Button type="submit" className="w-full h-12 text-base" disabled={loading}>
                {loading ? t('auth.verifying') : t('auth.verifyOTP')}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full h-12 text-base"
                onClick={() => setOtpSent(false)}
              >
                {t('auth.changePhone')}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Auth;
