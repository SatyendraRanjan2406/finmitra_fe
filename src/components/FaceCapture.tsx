import { useState, useRef, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Camera, RotateCcw, Check } from 'lucide-react';

interface FaceCaptureProps {
  onCapture: (imageBlob: Blob) => void;
  onCancel: () => void;
  loading?: boolean;
  buttonText?: string;
}

export const FaceCapture = ({ onCapture, onCancel, loading, buttonText }: FaceCaptureProps) => {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  // Attach stream to video element when both are available
  useEffect(() => {
    if (stream && videoRef.current && cameraActive) {
      const video = videoRef.current;
      video.srcObject = stream;
      
      const handleCanPlay = () => {
        setVideoReady(true);
      };
      
      video.addEventListener('canplay', handleCanPlay);
      
      // Check if already ready
      if (video.readyState >= 3) {
        setVideoReady(true);
      }
      
      return () => {
        video.removeEventListener('canplay', handleCanPlay);
      };
    }
  }, [stream, cameraActive]);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 640, height: 480 }
      });
      setStream(mediaStream);
      setCameraActive(true);
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setCameraActive(false);
    setVideoReady(false);
  }, [stream]);

  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const width = video.videoWidth || 640;
      const height = video.videoHeight || 480;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, width, height);
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        setCapturedImage(imageData);
        stopCamera();
      }
    }
  }, [stopCamera]);

  const retakePhoto = useCallback(() => {
    setCapturedImage(null);
    startCamera();
  }, [startCamera]);

  const confirmPhoto = useCallback(() => {
    if (capturedImage && canvasRef.current) {
      canvasRef.current.toBlob((blob) => {
        if (blob) {
          onCapture(blob);
        }
      }, 'image/jpeg', 0.8);
    }
  }, [capturedImage, onCapture]);

  const handleCancel = useCallback(() => {
    stopCamera();
    setCapturedImage(null);
    onCancel();
  }, [stopCamera, onCancel]);

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] bg-muted rounded-lg overflow-hidden">
        {!cameraActive && !capturedImage && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Camera className="h-16 w-16 text-muted-foreground mb-4" />
            <Button onClick={startCamera} variant="outline">
              {t('auth.openCamera')}
            </Button>
          </div>
        )}
        
        {cameraActive && !capturedImage && (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        )}
        
        {capturedImage && (
          <img
            src={capturedImage}
            alt="Captured face"
            className="w-full h-full object-cover"
          />
        )}
        
        <canvas ref={canvasRef} className="hidden" />
      </div>

      <div className="flex gap-2">
        {cameraActive && !capturedImage && (
          <>
            <Button onClick={capturePhoto} className="flex-1 h-12" disabled={!videoReady}>
              <Camera className="mr-2 h-4 w-4" />
              {t('auth.capturePhoto')}
            </Button>
            <Button onClick={handleCancel} variant="outline" className="h-12">
              {t('common.cancel')}
            </Button>
          </>
        )}
        
        {capturedImage && (
          <>
            <Button onClick={retakePhoto} variant="outline" className="flex-1 h-12">
              <RotateCcw className="mr-2 h-4 w-4" />
              {t('auth.retake')}
            </Button>
            <Button onClick={confirmPhoto} className="flex-1 h-12" disabled={loading}>
              <Check className="mr-2 h-4 w-4" />
              {loading ? t('auth.scanning') : (buttonText || t('auth.scanFace'))}
            </Button>
          </>
        )}
        
        {!cameraActive && !capturedImage && (
          <Button onClick={handleCancel} variant="outline" className="w-full h-12">
            {t('auth.useOtpInstead')}
          </Button>
        )}
      </div>
    </div>
  );
};
