import { BottomNav } from '@/components/BottomNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, DollarSign, PiggyBank, Video, FileText, Award, Play } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { getTrainingSections } from '@/lib/api';
import { Button } from '@/components/ui/button';

interface TrainingSection {
  id: number;
  title: string;
  description: string;
  content_type: 'video' | 'audio' | 'text';
  language: string;
  video_url: string | null;
  audio_url: string | null;
  text_content: string | null;
  is_active: boolean;
  score: number;
  order: number;
  questions_count: number;
  created_at: string;
  updated_at: string;
}

const FinancialHealth = () => {
  const { accessToken } = useAuth();

  const { data: trainingSections, isLoading } = useQuery({
    queryKey: ['trainingSections', accessToken],
    queryFn: () => getTrainingSections(accessToken!),
    enabled: !!accessToken,
  });

  const sections = trainingSections?.sections || [];

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Financial Health</h1>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-4 sm:space-y-6 p-4 sm:p-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl">Health Score: 65</CardTitle>
            <CardDescription>Your financial wellness overview</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Overall Health</span>
                <span className="text-sm text-muted-foreground">65%</span>
              </div>
              <Progress value={65} className="h-3" />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Income Stability</CardTitle>
                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Good</div>
              <Progress value={75} className="h-2 mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Savings Rate</CardTitle>
                <PiggyBank className="h-5 w-5 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">15%</div>
              <Progress value={60} className="h-2 mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Debt Management</CardTitle>
                <DollarSign className="h-5 w-5 text-orange-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Medium</div>
              <Progress value={50} className="h-2 mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Risk Coverage</CardTitle>
                <TrendingDown className="h-5 w-5 text-red-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Low</div>
              <Progress value={30} className="h-2 mt-2" />
            </CardContent>
          </Card>
        </div>

        {/* Financial Literacy & Training Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Award className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Financial Literacy & Training</h2>
          </div>

          {isLoading ? (
            <div className="grid gap-4 grid-cols-1">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader className="pb-3">
                    <div className="h-6 bg-muted rounded w-3/4" />
                    <div className="h-4 bg-muted rounded w-1/2 mt-2" />
                  </CardHeader>
                  <CardContent>
                    <div className="h-4 bg-muted rounded w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 grid-cols-1">
              {sections.map((section: TrainingSection) => (
                <Card key={section.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3 bg-primary/5 border-b">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <CardTitle className="text-lg">{section.title}</CardTitle>
                          {section.content_type === 'video' && (
                            <Badge variant="secondary" className="gap-1">
                              <Video className="h-3 w-3" />
                              Video
                            </Badge>
                          )}
                          {section.content_type === 'text' && (
                            <Badge variant="secondary" className="gap-1">
                              <FileText className="h-3 w-3" />
                              Text
                            </Badge>
                          )}
                        </div>
                        <CardDescription>{section.description}</CardDescription>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-sm font-semibold text-primary">{section.score} pts</div>
                        {section.questions_count > 0 && (
                          <div className="text-xs text-muted-foreground">
                            {section.questions_count} {section.questions_count === 1 ? 'question' : 'questions'}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="flex items-center justify-between">
                      {section.text_content && (
                        <p className="text-sm text-muted-foreground line-clamp-2 flex-1">
                          {section.text_content}
                        </p>
                      )}
                      {section.video_url && (
                        <Button 
                          className="gap-2"
                          onClick={() => window.open(section.video_url!, '_blank')}
                        >
                          <Play className="h-4 w-4" />
                          Watch Now
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default FinancialHealth;
