import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery, useMutation } from '@tanstack/react-query';
import { 
  getTrainingSectionDetails, 
  updateTrainingProgress, 
  submitTrainingAnswer 
} from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

interface Question {
  id: number;
  question_text: string;
  question_type: 'mcq_single' | 'mcq_multiple' | 'input' | 'file_upload';
  options: Array<{
    id: number;
    option_text: string;
    is_correct: boolean;
  }>;
  order: number;
}

interface ContentItem {
  type: 'video' | 'text';
  url?: string;
  content?: string;
  order: number;
}

interface TrainingSectionDetail {
  id: number;
  title: string;
  description: string;
  content_type: string;
  score: number;
  questions_count: number;
  ordered_content: ContentItem[];
  questions?: Question[];
}

const TrainingSection = () => {
  const { sectionId } = useParams();
  const navigate = useNavigate();
  const { accessToken } = useAuth();
  const [currentContentIndex, setCurrentContentIndex] = useState(0);
  const [showQuestions, setShowQuestions] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [completedQuestions, setCompletedQuestions] = useState<Set<number>>(new Set());

  const { data: sectionDetail, isLoading } = useQuery({
    queryKey: ['trainingSectionDetail', sectionId, accessToken],
    queryFn: () => getTrainingSectionDetails(accessToken!, Number(sectionId)),
    enabled: !!accessToken && !!sectionId,
  });

  const startMutation = useMutation({
    mutationFn: () => updateTrainingProgress(accessToken!, Number(sectionId), 'start'),
  });

  const videoCompletedMutation = useMutation({
    mutationFn: (videoIndex: number) => 
      updateTrainingProgress(accessToken!, Number(sectionId), 'video_completed', videoIndex),
  });

  const questionsStartedMutation = useMutation({
    mutationFn: () => updateTrainingProgress(accessToken!, Number(sectionId), 'questions_started'),
  });

  const questionsCompletedMutation = useMutation({
    mutationFn: () => updateTrainingProgress(accessToken!, Number(sectionId), 'questions_completed'),
  });

  const completeMutation = useMutation({
    mutationFn: () => updateTrainingProgress(accessToken!, Number(sectionId), 'complete'),
    onSuccess: () => {
      toast.success('Training completed! Points earned: ' + sectionDetail?.score);
      navigate('/financial-health');
    },
  });

  const submitAnswerMutation = useMutation({
    mutationFn: (data: { questionId: number; selectedOptions?: number[]; inputText?: string }) =>
      submitTrainingAnswer(accessToken!, Number(sectionId), data.questionId, data.selectedOptions, data.inputText),
    onSuccess: (data, variables) => {
      setCompletedQuestions(prev => new Set([...prev, variables.questionId]));
      toast.success('Answer submitted successfully!');
    },
    onError: () => {
      toast.error('Failed to submit answer');
    },
  });

  useEffect(() => {
    if (sectionDetail) {
      startMutation.mutate();
    }
  }, [sectionDetail]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading training content...</p>
        </div>
      </div>
    );
  }

  if (!sectionDetail) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Training section not found</p>
          <Button onClick={() => navigate('/financial-health')} className="mt-4">
            Back to Financial Health
          </Button>
        </div>
      </div>
    );
  }

  const section: TrainingSectionDetail = sectionDetail;
  const orderedContent = section.ordered_content || [];
  const currentContent = orderedContent[currentContentIndex];
  const totalContent = orderedContent.length;
  const questions = section.questions || [];
  const currentQuestion = questions[currentQuestionIndex];

  const handleContentNext = async () => {
    // Mark video as completed if it's a video
    if (currentContent?.type === 'video') {
      await videoCompletedMutation.mutateAsync(currentContentIndex);
    }

    if (currentContentIndex < totalContent - 1) {
      setCurrentContentIndex(currentContentIndex + 1);
    } else {
      // All content viewed, show questions if any
      if (questions.length > 0) {
        setShowQuestions(true);
        await questionsStartedMutation.mutateAsync();
      } else {
        // No questions, complete training
        await completeMutation.mutateAsync();
      }
    }
  };

  const handleAnswerChange = (questionId: number, value: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmitAnswer = async () => {
    const answer = answers[currentQuestion.id];
    
    if (!answer) {
      toast.error('Please provide an answer');
      return;
    }

    if (currentQuestion.question_type === 'mcq_single') {
      await submitAnswerMutation.mutateAsync({
        questionId: currentQuestion.id,
        selectedOptions: [answer],
      });
    } else if (currentQuestion.question_type === 'mcq_multiple') {
      await submitAnswerMutation.mutateAsync({
        questionId: currentQuestion.id,
        selectedOptions: answer,
      });
    } else if (currentQuestion.question_type === 'input') {
      await submitAnswerMutation.mutateAsync({
        questionId: currentQuestion.id,
        inputText: answer,
      });
    }
  };

  const handleQuestionNext = async () => {
    if (!completedQuestions.has(currentQuestion.id)) {
      toast.error('Please submit your answer first');
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // All questions completed
      await questionsCompletedMutation.mutateAsync();
      await completeMutation.mutateAsync();
    }
  };

  const progressValue = showQuestions 
    ? ((currentQuestionIndex + 1) / questions.length) * 100
    : ((currentContentIndex + 1) / totalContent) * 100;

  return (
    <div className="min-h-screen bg-background pb-6">
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center gap-4 p-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate('/financial-health')}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-lg sm:text-xl font-bold">{section.title}</h1>
            <p className="text-sm text-muted-foreground">{section.description}</p>
          </div>
        </div>
        <div className="px-4 pb-3">
          <Progress value={progressValue} className="h-2" />
          <p className="text-xs text-muted-foreground mt-2">
            {showQuestions 
              ? `Question ${currentQuestionIndex + 1} of ${questions.length}`
              : `Content ${currentContentIndex + 1} of ${totalContent}`}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl p-4 space-y-6">
        {!showQuestions ? (
          <Card>
            <CardHeader>
              <CardTitle>
                {currentContent?.type === 'video' ? 'Watch Video' : 'Read Content'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {currentContent?.type === 'video' && currentContent.url && (
                <div className="aspect-video rounded-lg overflow-hidden bg-black">
                  <video 
                    key={currentContent.url}
                    controls 
                    controlsList="nodownload"
                    className="w-full h-full"
                    src={currentContent.url}
                    onError={(e) => {
                      console.error('Video load error:', e);
                      toast.error('Failed to load video. Please check the video URL.');
                    }}
                    onLoadedData={() => {
                      console.log('Video loaded successfully');
                    }}
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              )}
              
              {currentContent?.type === 'text' && currentContent.content && (
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <pre className="whitespace-pre-wrap font-sans">{currentContent.content}</pre>
                </div>
              )}

              <div className="flex justify-end">
                <Button onClick={handleContentNext}>
                  {currentContentIndex < totalContent - 1 ? 'Next' : 'Continue to Questions'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Question {currentQuestionIndex + 1}
                {completedQuestions.has(currentQuestion.id) && (
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                )}
              </CardTitle>
              <CardDescription>{currentQuestion.question_text}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {currentQuestion.question_type === 'mcq_single' && (
                <RadioGroup 
                  value={answers[currentQuestion.id]?.toString()}
                  onValueChange={(value) => handleAnswerChange(currentQuestion.id, Number(value))}
                >
                  {currentQuestion.options.map((option) => (
                    <div key={option.id} className="flex items-center space-x-2">
                      <RadioGroupItem value={option.id.toString()} id={`option-${option.id}`} />
                      <Label htmlFor={`option-${option.id}`} className="cursor-pointer">
                        {option.option_text}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              )}

              {currentQuestion.question_type === 'mcq_multiple' && (
                <div className="space-y-3">
                  {currentQuestion.options.map((option) => (
                    <div key={option.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`option-${option.id}`}
                        checked={answers[currentQuestion.id]?.includes(option.id)}
                        onCheckedChange={(checked) => {
                          const current = answers[currentQuestion.id] || [];
                          const updated = checked
                            ? [...current, option.id]
                            : current.filter((id: number) => id !== option.id);
                          handleAnswerChange(currentQuestion.id, updated);
                        }}
                      />
                      <Label htmlFor={`option-${option.id}`} className="cursor-pointer">
                        {option.option_text}
                      </Label>
                    </div>
                  ))}
                </div>
              )}

              {currentQuestion.question_type === 'input' && (
                <Textarea
                  placeholder="Type your answer here..."
                  value={answers[currentQuestion.id] || ''}
                  onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                  rows={4}
                />
              )}

              <div className="flex gap-3 justify-end">
                {!completedQuestions.has(currentQuestion.id) && (
                  <Button 
                    onClick={handleSubmitAnswer}
                    disabled={submitAnswerMutation.isPending}
                  >
                    {submitAnswerMutation.isPending ? 'Submitting...' : 'Submit Answer'}
                  </Button>
                )}
                {completedQuestions.has(currentQuestion.id) && (
                  <Button onClick={handleQuestionNext}>
                    {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Complete Training'}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default TrainingSection;
