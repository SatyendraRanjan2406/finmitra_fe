import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useLanguage, languages } from '@/contexts/LanguageContext';
import { useTranslation } from 'react-i18next';

export const FirstTimeLanguagePopup = () => {
  const { showLanguagePopup, changeLanguage, hideLanguagePopup } = useLanguage();
  const { t } = useTranslation();

  const handleLanguageSelect = (langCode: string) => {
    changeLanguage(langCode);
    hideLanguagePopup();
  };

  return (
    <Dialog open={showLanguagePopup} onOpenChange={hideLanguagePopup}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">{t('common.selectLanguage')}</DialogTitle>
          <DialogDescription className="text-center">
            Choose your preferred language / अपनी भाषा चुनें
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3 py-4">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              variant="outline"
              onClick={() => handleLanguageSelect(lang.code)}
              className="h-auto py-3 flex flex-col gap-1 hover:bg-primary/10"
            >
              <span className="font-semibold">{lang.nativeName}</span>
              <span className="text-xs text-muted-foreground">{lang.name}</span>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
