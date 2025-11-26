import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated, needsQuestionnaire } = useAuth();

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
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center space-y-3 px-4 py-6 sm:px-6 sm:py-8">
          <CardTitle className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Fintech for Gig Workers
          </CardTitle>
          <CardDescription className="text-base sm:text-lg">
            Empowering gig workers with smart financial solutions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 px-4 sm:px-6 pb-6 sm:pb-8">
          <div className="space-y-3 sm:space-y-4">
            <div className="rounded-lg bg-muted p-4 sm:p-5 hover:bg-muted/80 transition-colors">
              <h3 className="font-semibold text-base sm:text-lg mb-1">📊 Financial Health Score</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Get personalized UHFS score based on your profile
              </p>
            </div>
            <div className="rounded-lg bg-muted p-4 sm:p-5 hover:bg-muted/80 transition-colors">
              <h3 className="font-semibold text-base sm:text-lg mb-1">💰 Smart Products</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Access loans, savings, and insurance tailored for you
              </p>
            </div>
            <div className="rounded-lg bg-muted p-4 sm:p-5 hover:bg-muted/80 transition-colors">
              <h3 className="font-semibold text-base sm:text-lg mb-1">🎓 Financial Literacy</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Learn and grow with gamified modules
              </p>
            </div>
          </div>
          <Button onClick={handleGetStarted} className="w-full h-12 sm:h-14 text-base sm:text-lg" size="lg">
            Get Started
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
