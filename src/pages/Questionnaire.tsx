import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { questionnaireQuestions, questionnaireCategories } from '@/types/questionnaire';
import { 
  savePersonalDemographic, 
  saveIncomeEmployment, 
  saveBankingAccess, 
  saveCreditLiabilities,
  saveSavingsInsurance,
  saveExpensesObligations,
  saveBehavioralPsychometric,
  saveGovernmentScheme,
  calculateUHFSScore 
} from '@/lib/api';
import {
  getPersonalDemographic,
  getIncomeEmployment,
  getBankingAccess,
  getCreditLiabilities,
  getSavingsInsurance,
  getExpensesObligations,
  getBehavioralPsychometric,
  getGovernmentScheme,
} from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import UHFSLoadingScreen from '@/components/UHFSLoadingScreen';
import ConsentForm from '@/components/ConsentForm';

const Questionnaire = () => {
  const [consentGiven, setConsentGiven] = useState(false);
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  const [calculatingScore, setCalculatingScore] = useState(false);
  const { accessToken, completeQuestionnaire } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useTranslation();

  const currentCategory = questionnaireCategories[currentCategoryIndex];
  const categoryQuestions = questionnaireQuestions.filter(q => q.category === currentCategory);
  const progress = ((currentCategoryIndex + 1) / questionnaireCategories.length) * 100;

  const handleAnswerChange = (questionId: string, value: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  // Map API step keys (snake_case) to our front-end category names
  const STEP_TO_CATEGORY: Record<string, string> = {
    personal_demographic: 'PersonalDemographic',
    income_employment: 'IncomeEmployment',
    banking_financial_access: 'BankingFinancialAccess',
    credit_liabilities: 'CreditLiabilities',
    savings_insurance: 'SavingsInsurance',
    expenses_obligations: 'ExpensesObligations',
    behavioral_psychometric: 'BehavioralPsychometric',
    government_scheme_eligibility: 'GovernmentSchemeEligibility',
    user_financial_literacy: 'PersonalDemographic', // fallback
  };

  // On mount: set initial step from query param if provided and prefetch saved answers
  useEffect(() => {
    // parse ?step=income_employment
    const params = new URLSearchParams(location.search);
    const step = params.get('step');
    if (step && STEP_TO_CATEGORY[step]) {
      const cat = STEP_TO_CATEGORY[step];
      const idx = questionnaireCategories.indexOf(cat);
      if (idx >= 0) setCurrentCategoryIndex(idx);
    }

    // Prefetch all saved questionnaire steps and merge into answers
    const fetchAll = async () => {
      if (!accessToken) return;
      try {
        const results = await Promise.allSettled([
          getPersonalDemographic(accessToken),
          getIncomeEmployment(accessToken),
          getBankingAccess(accessToken),
          getCreditLiabilities(accessToken),
          getSavingsInsurance(accessToken),
          getExpensesObligations(accessToken),
          getBehavioralPsychometric(accessToken),
          getGovernmentScheme(accessToken),
        ]);

        const merged: Record<string, any> = {};

        results.forEach((r) => {
          if (r.status === 'fulfilled' && r.value && typeof r.value === 'object') {
            Object.keys(r.value).forEach((k) => {
              // Only set values that are not null/undefined
              const v = (r as any).value[k];
              if (v !== null && v !== undefined) merged[k] = v;
            });
          }
        });

        // Merge with existing answers state
        setAnswers((prev) => ({ ...merged, ...prev }));
      } catch (err) {
        // ignore prefetch errors
      }
    };

    fetchAll();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessToken]);

  const handleNext = async () => {
    if (!accessToken) return;

    setLoading(true);
    try {
      const categoryAnswers = categoryQuestions.reduce((acc, q) => {
        if (answers[q.id] !== undefined) {
          acc[q.field] = answers[q.id];
        }
        return acc;
      }, {} as Record<string, any>);

      // Call the appropriate API based on current category
      switch (currentCategory) {
        case 'PersonalDemographic':
          await savePersonalDemographic(accessToken, categoryAnswers);
          break;
        case 'IncomeEmployment':
          await saveIncomeEmployment(accessToken, categoryAnswers);
          break;
        case 'BankingFinancialAccess':
          await saveBankingAccess(accessToken, categoryAnswers);
          break;
        case 'CreditLiabilities':
          await saveCreditLiabilities(accessToken, categoryAnswers);
          break;
        case 'SavingsInsurance':
          await saveSavingsInsurance(accessToken, categoryAnswers);
          break;
        case 'ExpensesObligations':
          await saveExpensesObligations(accessToken, categoryAnswers);
          break;
        case 'BehavioralPsychometric':
          await saveBehavioralPsychometric(accessToken, categoryAnswers);
          break;
        case 'GovernmentSchemeEligibility':
          await saveGovernmentScheme(accessToken, categoryAnswers);
          break;
      }

      if (currentCategoryIndex < questionnaireCategories.length - 1) {
        setCurrentCategoryIndex(prev => prev + 1);
        toast({ title: t('questionnaire.progressSaved'), description: `${currentCategoryIndex + 1} / ${questionnaireCategories.length}` });
      } else {
        // Show loader and calculate score
        setLoading(false);
        setCalculatingScore(true);
        try {
          await calculateUHFSScore(accessToken);
          completeQuestionnaire();
          // Navigate to dashboard after successful calculation
          navigate('/dashboard');
        } catch (error: any) {
          setCalculatingScore(false);
          const errorMessage = error?.detail || error?.message || t('questionnaire.saveFailed');
          toast({ title: t('auth.error'), description: errorMessage, variant: 'destructive' });
        }
      }
    } catch (error: any) {
      const errorMessage = error?.detail || error?.message || t('questionnaire.saveFailed');
      toast({ title: t('auth.error'), description: errorMessage, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (currentCategoryIndex > 0) {
      setCurrentCategoryIndex(prev => prev - 1);
    }
  };

  const renderQuestion = (question: typeof questionnaireQuestions[0]) => {
    switch (question.type) {
      case 'text':
        return (
          <Input
            value={answers[question.id] || ''}
            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
            placeholder={t('questionnaire.enterValue')}
            className="h-11 sm:h-10 text-base"
          />
        );
      
      case 'number':
        return (
          <Input
            type="number"
            value={answers[question.id] || ''}
            onChange={(e) => handleAnswerChange(question.id, Number(e.target.value))}
            min={question.min}
            max={question.max}
            placeholder={t('questionnaire.enterValue')}
            className="h-11 sm:h-10 text-base"
          />
        );
      
      case 'dropdown':
        return (
          <Select value={answers[question.id] ?? ''} onValueChange={(val) => handleAnswerChange(question.id, val)}>
            <SelectTrigger className="h-11 sm:h-10 text-base">
              <SelectValue placeholder={t('questionnaire.selectValue')} />
            </SelectTrigger>
            <SelectContent>
              {question.options?.map((opt) => {
                // Create a more flexible option key generation
                let optionKey = opt.toLowerCase().replace(/[^a-z0-9]/g, '');
                
                // Handle special cases for education levels
                if (question.id === 'education_level') {
                  optionKey = 'education' + opt.charAt(0).toUpperCase() + opt.slice(1).toLowerCase().replace(/[^a-z0-9]/g, '');
                }
                
                // Handle children options
                if (question.id === 'children' && opt.startsWith('Yes')) {
                  if (opt.includes('Son')) optionKey = 'childrenSons';
                  else if (opt.includes('Daughter')) optionKey = 'childrenDaughters';
                  else if (opt.includes('Both')) optionKey = 'childrenBoth';
                } else if (question.id === 'children' && opt === 'No') {
                  optionKey = 'childrenNo';
                }
                
                // Handle income options
                if (question.id === 'monthly_income_range') {
                  if (opt === '< ₹10,000') optionKey = 'income1';
                  else if (opt === '₹10,000 - ₹20,000') optionKey = 'income2';
                  else if (opt === '₹20,000 - ₹30,000') optionKey = 'income3';
                  else if (opt === '> ₹30,000') optionKey = 'income4';
                }
                
                // Handle income variability
                if (question.id === 'income_variability') {
                  if (opt === 'Same every month') optionKey = 'incomeSame';
                  else if (opt === 'Fluctuates') optionKey = 'incomeFluctuates';
                }
                
                const translatedOpt = t(`questionnaire.options.${optionKey}`, opt);
                return <SelectItem key={opt} value={opt} className="text-base">{translatedOpt}</SelectItem>;
              })}
            </SelectContent>
          </Select>
        );
      
      case 'boolean':
        return (
          <div className="grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant={answers[question.id] === true ? 'default' : 'outline'}
              onClick={() => handleAnswerChange(question.id, true)}
              className="h-12 text-base"
            >
              {t('common.yes')}
            </Button>
            <Button
              type="button"
              variant={answers[question.id] === false ? 'default' : 'outline'}
              onClick={() => handleAnswerChange(question.id, false)}
              className="h-12 text-base"
            >
              {t('common.no')}
            </Button>
          </div>
        );
      
      case 'slider':
        return (
          <div className="space-y-4 pt-2">
            <Slider
              value={[answers[question.id] || question.min || 0]}
              onValueChange={(val) => handleAnswerChange(question.id, val[0])}
              min={question.min}
              max={question.max}
              step={question.step}
              className="touch-none"
            />
            <div className="text-base sm:text-sm font-medium text-center bg-muted rounded-lg py-2">
              ₹{(answers[question.id] || question.min || 0).toLocaleString('en-IN')}
            </div>
          </div>
        );
      
      case 'multi-select':
        return (
          <div className="space-y-3">
            {question.options?.map((opt) => {
              const optionKey = opt.toLowerCase().replace(/[^a-z0-9]/g, '');
              const translatedOpt = t(`questionnaire.options.${optionKey}`, opt);
              return (
                <div key={opt} className="flex items-center space-x-3 p-3 rounded-lg border">
                  <Checkbox
                    id={`${question.id}-${opt}`}
                    checked={(answers[question.id] || []).includes(opt)}
                    onCheckedChange={(checked) => {
                      const current = answers[question.id] || [];
                      if (checked) {
                        handleAnswerChange(question.id, [...current, opt]);
                      } else {
                        handleAnswerChange(question.id, current.filter((v: string) => v !== opt));
                      }
                    }}
                    className="h-5 w-5"
                  />
                  <Label htmlFor={`${question.id}-${opt}`} className="text-base flex-1 cursor-pointer">
                    {translatedOpt}
                  </Label>
                </div>
              );
            })}
          </div>
        );
      
      default:
        return null;
    }
  };

  if (calculatingScore) {
    return <UHFSLoadingScreen />;
  }

  if (!consentGiven) {
    return (
      <ConsentForm
        type="onboarding"
        onAccept={() => setConsentGiven(true)}
        onDecline={() => navigate('/')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6">
      <div className="mx-auto max-w-2xl space-y-4 sm:space-y-6 py-4 sm:py-8">
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold">{t('questionnaire.title')}</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            {t('questionnaire.step')} {currentCategoryIndex + 1} {t('questionnaire.of')} {questionnaireCategories.length}
          </p>
          <Progress value={progress} className="h-2 sm:h-3" />
        </div>

        <Card>
          <CardHeader className="px-4 sm:px-6">
            <CardTitle className="text-xl sm:text-2xl">{t(`questionnaire.categories.${currentCategory}`)}</CardTitle>
            <CardDescription className="text-sm sm:text-base">
              {t('questionnaire.answerAll')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 px-4 sm:px-6">
            {categoryQuestions.map((question) => {
              // Convert snake_case to camelCase for translation key
              const fieldKey = question.id.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
              const translatedLabel = t(`questionnaire.fields.${fieldKey}`, question.label);
              return (
                <div key={question.id} className="space-y-3">
                  <Label htmlFor={question.id} className="text-sm sm:text-base font-medium">
                    {translatedLabel}
                  </Label>
                  {renderQuestion(question)}
                </div>
              );
            })}
          </CardContent>
        </Card>

        <div className="flex gap-3 sm:gap-4 sticky bottom-4 sm:static">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentCategoryIndex === 0 || loading}
            className="flex-1 h-12 text-base"
          >
            {t('common.back')}
          </Button>
          <Button
            onClick={handleNext}
            disabled={loading}
            className="flex-1 h-12 text-base"
          >
            {loading ? t('common.saving') : currentCategoryIndex === questionnaireCategories.length - 1 ? t('common.complete') : t('common.next')}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Questionnaire;
