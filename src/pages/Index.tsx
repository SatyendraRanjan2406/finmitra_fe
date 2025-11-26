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
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold">Fintech for Gig Workers</CardTitle>
          <CardDescription className="text-lg">
            Empowering gig workers with smart financial solutions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="rounded-lg bg-muted p-4">
              <h3 className="font-semibold">📊 Financial Health Score</h3>
              <p className="text-sm text-muted-foreground">Get personalized UHFS score based on your profile</p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <h3 className="font-semibold">💰 Smart Products</h3>
              <p className="text-sm text-muted-foreground">Access loans, savings, and insurance tailored for you</p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <h3 className="font-semibold">🎓 Financial Literacy</h3>
              <p className="text-sm text-muted-foreground">Learn and grow with gamified modules</p>
            </div>
          </div>
          <Button onClick={handleGetStarted} className="w-full" size="lg">
            Get Started
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
