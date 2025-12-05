import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface VideoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const VIDEO_URLS: Record<string, string> = {
  en: 'https://finmitratraining.s3.ap-south-1.amazonaws.com/english.mp4',
  hi: 'https://finmitratraining.s3.ap-south-1.amazonaws.com/hindi.mp4',
  kn: 'https://finmitratraining.s3.ap-south-1.amazonaws.com/kannada.mp4',
};

export const VideoModal = ({ open, onOpenChange }: VideoModalProps) => {
  const { currentLanguage } = useLanguage();
  
  // Get video URL based on language, fallback to English
  const videoUrl = VIDEO_URLS[currentLanguage] || VIDEO_URLS.en;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl p-0 bg-black border-0 overflow-hidden">
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="aspect-video w-full">
          {open && (
            <video
              src={videoUrl}
              controls
              autoPlay
              className="w-full h-full"
            >
              Your browser does not support the video tag.
            </video>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
