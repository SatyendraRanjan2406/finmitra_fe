import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield } from 'lucide-react';

interface ConsentFormProps {
  type: 'onboarding' | 'purchase';
  onAccept: () => void;
  onDecline?: () => void;
  productName?: string;
}

const ConsentForm = ({ type, onAccept, onDecline, productName }: ConsentFormProps) => {
  const { t } = useTranslation();
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 flex items-center justify-center overflow-auto">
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
        <CardContent className="space-y-6">
          <div
            className="flex items-start space-x-3 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
          >
            <Checkbox
              id="userAgreement"
              checked={agreed}
              onCheckedChange={(checked) => setAgreed(checked as boolean)}
              className="mt-1 h-5 w-5"
            />
            <div className="flex-1 space-y-1">
              <label
                htmlFor="userAgreement"
                className="text-sm sm:text-base font-medium cursor-pointer"
              >
                {t('consent.agreementTitle')} <span className="text-destructive">*</span>
              </label>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {type === 'onboarding' 
                  ? t('consent.agreementDescOnboarding')
                  : t('consent.agreementDescPurchase')}
              </p>
            </div>
          </div>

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
                disabled={!agreed}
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
