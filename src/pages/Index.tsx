import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Wallet, Shield, BookOpen, Bike, Package } from 'lucide-react';
import deliveryWorker from '@/assets/delivery-worker.jpg';
import autoDriver from '@/assets/auto-driver.jpg';

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated, needsQuestionnaire } = useAuth();
  const { t } = useTranslation();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      if (needsQuestionnaire) {
        navigate('/questionnaire');
      } else {
        navigate('/dashboard');
      }
    } else {
      navigate('/auth');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 sm:p-6">
      <Card className="w-full max-w-4xl">
        <CardHeader className="text-center space-y-3 px-4 py-6 sm:px-6 sm:py-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <img src={deliveryWorker} alt="Delivery worker" className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover" />
            <Bike className="h-8 w-8 sm:h-12 sm:w-12 text-primary" />
            <img src={autoDriver} alt="Auto driver" className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover" />
          </div>
          <CardTitle className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            {t('landing.title')}
          </CardTitle>
          <CardDescription className="text-base sm:text-lg">
            {t('landing.subtitle')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 px-4 sm:px-6 pb-6 sm:pb-8">
          <div className="space-y-3 sm:space-y-4">
            <div className="rounded-lg bg-muted p-4 sm:p-5 hover:bg-muted/80 transition-colors">
              <h3 className="font-semibold text-base sm:text-lg mb-1 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                {t('landing.features.healthScore')}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                {t('landing.features.healthScoreDesc')}
              </p>
            </div>
            <div className="rounded-lg bg-muted p-4 sm:p-5 hover:bg-muted/80 transition-colors">
              <h3 className="font-semibold text-base sm:text-lg mb-1 flex items-center gap-2">
                <Wallet className="h-5 w-5 text-primary" />
                {t('landing.features.products')}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                {t('landing.features.productsDesc')}
              </p>
            </div>
            <div className="rounded-lg bg-muted p-4 sm:p-5 hover:bg-muted/80 transition-colors">
              <h3 className="font-semibold text-base sm:text-lg mb-1 flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                {t('landing.features.protection')}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                {t('landing.features.protectionDesc')}
              </p>
            </div>
            <div className="rounded-lg bg-muted p-4 sm:p-5 hover:bg-muted/80 transition-colors">
              <h3 className="font-semibold text-base sm:text-lg mb-1 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                {t('landing.features.literacy')}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                {t('landing.features.literacyDesc')}
              </p>
            </div>
          </div>
          <Button onClick={handleGetStarted} className="w-full h-12 sm:h-14 text-base sm:text-lg" size="lg">
            <Package className="mr-2 h-5 w-5" />
            {t('common.getStarted')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
