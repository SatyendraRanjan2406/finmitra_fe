import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { sendOTP, verifyOTP } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { LanguageSelector } from '@/components/LanguageSelector';

const Auth = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useTranslation();

  const validatePhoneNumber = (phone: string): boolean => {
    // Must start with + followed by country code and digits
    const phoneRegex = /^\+\d{10,15}$/;
    return phoneRegex.test(phone);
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
      await sendOTP(phoneNumber);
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
      const data = await verifyOTP(phoneNumber, otpCode);
      if (data.access && data.refresh && data.user) {
        // Check if user needs to complete questionnaire (default to true for new users)
        const needsQuestionnaire = data.needs_questionnaire ?? data.user.needs_questionnaire ?? true;
        login(data.access, data.refresh, data.user.id, needsQuestionnaire);
        toast({ 
          title: t('auth.success'), 
          description: t('auth.loginSuccess')
        });

        // If backend returned answered questionnaire fragments, navigate user
        // to the first unanswered step. The verify-otp response might include
        // objects like `personal_demographic`, `income_employment`, etc.
        const API_STEPS = [
          'personal_demographic',
          'income_employment',
          'banking_financial_access',
          'credit_liabilities',
          'savings_insurance',
          'expenses_obligations',
          'behavioral_psychometric',
          'government_scheme_eligibility',
          'user_financial_literacy',
        ];

        const getStepObj = (stepKey: string) => {
          return data[stepKey] ?? data.user?.[stepKey] ?? data.questionnaire?.[stepKey] ?? null;
        };

        if (needsQuestionnaire) {
          let firstMissing: string | null = null;
          for (const s of API_STEPS) {
            const obj = getStepObj(s);
            if (!obj || (typeof obj === 'object' && Object.keys(obj).length === 0)) {
              firstMissing = s;
              break;
            }
          }

          if (firstMissing) {
            // pass the API step key as a query param so Questionnaire can open
            // the correct category
            navigate(`/questionnaire?step=${firstMissing}`);
          } else {
            // all answered according to backend — go to dashboard
            navigate('/dashboard');
          }
        } else {
          navigate('/dashboard');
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
                <Input
                  type="tel"
                  placeholder={t('auth.enterPhone')}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                  className="h-12 text-base"
                />
                <p className="text-xs text-muted-foreground">{t('auth.phoneHint')}</p>
              </div>
              <Button type="submit" className="w-full h-12 text-base" disabled={loading}>
                {loading ? t('auth.sending') : t('auth.sendOTP')}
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
