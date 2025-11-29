import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2 } from 'lucide-react';

const UHFSLoadingScreen = () => {
  const { t } = useTranslation();
  const [messageIndex, setMessageIndex] = useState(0);
  
  const messages = [
    t('questionnaire.loadingMessages.calculating'),
    t('questionnaire.loadingMessages.preparingDashboard'),
    t('questionnaire.loadingMessages.recommendingSchemes'),
    t('questionnaire.loadingMessages.spendingWisely'),
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center space-y-6 px-6">
        <div className="relative">
          <Loader2 className="h-16 w-16 animate-spin text-primary mx-auto" />
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground">
            {messages[messageIndex]}
          </h2>
          <div className="flex gap-2 justify-center mt-4">
            {messages.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  index === messageIndex ? 'bg-primary w-8' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UHFSLoadingScreen;
