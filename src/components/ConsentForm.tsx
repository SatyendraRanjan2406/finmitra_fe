import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Shield, FileText, Lock, UserCheck } from 'lucide-react';

interface ConsentFormProps {
  type: 'onboarding' | 'purchase';
  onAccept: () => void;
  onDecline?: () => void;
  productName?: string;
}

const ConsentForm = ({ type, onAccept, onDecline, productName }: ConsentFormProps) => {
  const { t } = useTranslation();
  const [consents, setConsents] = useState({
    dataCollection: false,
    termsConditions: false,
    privacyPolicy: false,
    communication: false,
  });

  const allRequired = consents.dataCollection && consents.termsConditions && consents.privacyPolicy;

  const handleConsentChange = (key: keyof typeof consents, checked: boolean) => {
    setConsents(prev => ({ ...prev, [key]: checked }));
  };

  const consentItems = type === 'onboarding' ? [
    {
      key: 'dataCollection',
      icon: <FileText className="h-5 w-5 text-primary" />,
      title: t('consent.dataCollectionTitle'),
      description: t('consent.dataCollectionDesc'),
      required: true,
    },
    {
      key: 'termsConditions',
      icon: <Shield className="h-5 w-5 text-primary" />,
      title: t('consent.termsTitle'),
      description: t('consent.termsDesc'),
      required: true,
    },
    {
      key: 'privacyPolicy',
      icon: <Lock className="h-5 w-5 text-primary" />,
      title: t('consent.privacyTitle'),
      description: t('consent.privacyDesc'),
      required: true,
    },
    {
      key: 'communication',
      icon: <UserCheck className="h-5 w-5 text-muted-foreground" />,
      title: t('consent.communicationTitle'),
      description: t('consent.communicationDesc'),
      required: false,
    },
  ] : [
    {
      key: 'dataCollection',
      icon: <FileText className="h-5 w-5 text-primary" />,
      title: t('consent.purchaseDataTitle'),
      description: t('consent.purchaseDataDesc'),
      required: true,
    },
    {
      key: 'termsConditions',
      icon: <Shield className="h-5 w-5 text-primary" />,
      title: t('consent.purchaseTermsTitle'),
      description: t('consent.purchaseTermsDesc'),
      required: true,
    },
    {
      key: 'privacyPolicy',
      icon: <Lock className="h-5 w-5 text-primary" />,
      title: t('consent.kycConsentTitle'),
      description: t('consent.kycConsentDesc'),
      required: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 flex items-center justify-center">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-xl sm:text-2xl">
            {type === 'onboarding' ? t('consent.onboardingTitle') : t('consent.purchaseTitle')}
          </CardTitle>
          <CardDescription className="text-sm sm:text-base">
            {type === 'onboarding' 
              ? t('consent.onboardingSubtitle')
              : t('consent.purchaseSubtitle', { productName: productName || '' })}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ScrollArea className="h-[300px] sm:h-auto sm:max-h-[400px] pr-4">
            <div className="space-y-4">
              {consentItems.map((item) => (
                <div
                  key={item.key}
                  className="flex items-start space-x-3 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                >
                  <Checkbox
                    id={item.key}
                    checked={consents[item.key as keyof typeof consents]}
                    onCheckedChange={(checked) => 
                      handleConsentChange(item.key as keyof typeof consents, checked as boolean)
                    }
                    className="mt-1 h-5 w-5"
                  />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      {item.icon}
                      <label
                        htmlFor={item.key}
                        className="text-sm sm:text-base font-medium cursor-pointer"
                      >
                        {item.title}
                        {item.required && <span className="text-destructive ml-1">*</span>}
                      </label>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="pt-4 border-t space-y-3">
            <p className="text-xs text-muted-foreground text-center">
              {t('consent.requiredNote')}
            </p>
            <div className="flex gap-3">
              {onDecline && (
                <Button
                  variant="outline"
                  onClick={onDecline}
                  className="flex-1 h-12"
                >
                  {t('consent.decline')}
                </Button>
              )}
              <Button
                onClick={onAccept}
                disabled={!allRequired}
                className="flex-1 h-12"
              >
                {t('consent.accept')}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConsentForm;
