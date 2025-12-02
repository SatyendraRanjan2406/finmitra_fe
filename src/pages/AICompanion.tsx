import { useState, useEffect, useRef } from 'react';
import { BottomNav } from '@/components/BottomNav';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Bot, User, Loader2, Mic, Square, Volume2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { initAIChatSession, sendAIChatMessage, sendVoiceMessage } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { useVoiceRecorder } from '@/hooks/useVoiceRecorder';
import { useLanguage } from '@/contexts/LanguageContext';

interface Message {
  id?: number;
  role: 'user' | 'assistant';
  content: string;
  created_at?: string;
  audioUrl?: string;
}

// Language code mapping for voice API
const languageCodeMap: Record<string, string> = {
  'en': 'en-IN',
  'hi': 'hi-IN',
  'ta': 'ta-IN',
  'te': 'te-IN',
  'bn': 'bn-IN',
  'ml': 'ml-IN',
  'pa': 'pa-IN',
  'gu': 'gu-IN',
  'mr': 'mr-IN',
};

const AICompanion = () => {
  const { accessToken } = useAuth();
  const { toast } = useToast();
  const { currentLanguage } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const { isRecording, startRecording, stopRecording, recordingTime } = useVoiceRecorder();

  useEffect(() => {
    const initSession = async () => {
      if (!accessToken) return;
      
      try {
        const response = await initAIChatSession(accessToken);
        setSessionId(response.session.id);
        
        // Load last messages if any
        if (response.session.last_messages && response.session.last_messages.length > 0) {
          setMessages(response.session.last_messages.reverse());
        } else {
          // Show welcome message
          setMessages([
            { role: 'assistant', content: 'Hello! I\'m your AI financial companion. How can I help you today?' }
          ]);
        }
      } catch (error) {
        console.error('Failed to initialize chat session:', error);
        toast({
          title: 'Error',
          description: 'Failed to initialize chat session. Please try again.',
          variant: 'destructive',
        });
      } finally {
        setIsInitializing(false);
      }
    };

    initSession();
  }, [accessToken, toast]);

  const handleSend = async () => {
    if (!input.trim() || !sessionId || !accessToken) return;
    
    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    try {
      const response = await sendAIChatMessage(accessToken, sessionId, input);
      
      // Add assistant response
      if (response.assistant_message) {
        setMessages(prev => [...prev, response.assistant_message]);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceRecord = async () => {
    if (isRecording) {
      // Stop recording and send
      const audioBlob = await stopRecording();
      if (!audioBlob || !accessToken) return;
      
      setIsLoading(true);
      const userMessage: Message = { role: 'user', content: '🎤 Voice message sent...' };
      setMessages(prev => [...prev, userMessage]);
      
      try {
        const language = languageCodeMap[currentLanguage] || 'en-IN';
        const response = await sendVoiceMessage(accessToken, audioBlob, language);
        
        // Update with transcribed text if available
        if (response.transcribed_text) {
          setMessages(prev => {
            const updated = [...prev];
            let lastUserIdx = -1;
            for (let i = updated.length - 1; i >= 0; i--) {
              if (updated[i].role === 'user') {
                lastUserIdx = i;
                break;
              }
            }
            if (lastUserIdx !== -1) {
              updated[lastUserIdx] = { ...updated[lastUserIdx], content: `🎤 "${response.transcribed_text}"` };
            }
            return updated;
          });
        }
        
        // Add assistant response - either audio or text
        if (response.audioUrl) {
          // Audio response from Polly
          setMessages(prev => [...prev, { 
            role: 'assistant', 
            content: '🔊 Voice response',
            audioUrl: response.audioUrl
          }]);
        } else if (response.text) {
          // Text fallback when Polly fails
          setMessages(prev => [...prev, { 
            role: 'assistant', 
            content: response.text
          }]);
          if (response.warning) {
            toast({
              title: 'Voice unavailable',
              description: 'Text response shown instead.',
            });
          }
        }
      } catch (error) {
        console.error('Failed to send voice message:', error);
        toast({
          title: 'Error',
          description: 'Failed to send voice message. Please try again.',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    } else {
      // Start recording
      try {
        await startRecording();
      } catch (error) {
        toast({
          title: 'Microphone Access Required',
          description: 'Please allow microphone access to use voice recording.',
          variant: 'destructive',
        });
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isInitializing) {
    return (
      <div className="flex flex-col h-screen bg-background items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Initializing chat session...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">AI Companion</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-32">
        {messages.map((message, index) => (
          <div
            key={message.id || index}
            className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.role === 'assistant' && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary">
                <Bot className="h-4 w-4 text-primary-foreground" />
              </div>
            )}
            <Card className={`max-w-[80%] ${message.role === 'user' ? 'bg-primary text-primary-foreground' : ''}`}>
              <CardContent className="p-3 sm:p-4">
                <p className="text-sm sm:text-base whitespace-pre-wrap">{message.content}</p>
                {message.audioUrl && (
                  <div className="mt-2 flex items-center gap-2">
                    <Volume2 className="h-4 w-4 text-primary" />
                    <audio 
                      controls 
                      src={message.audioUrl} 
                      className="h-8 w-full max-w-[200px]"
                      autoPlay
                    />
                  </div>
                )}
              </CardContent>
            </Card>
            {message.role === 'user' && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                <User className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary">
              <Bot className="h-4 w-4 text-primary-foreground" />
            </div>
            <Card className="max-w-[80%]">
              <CardContent className="p-3 sm:p-4">
                <Loader2 className="h-4 w-4 animate-spin" />
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <div className="fixed bottom-16 sm:bottom-20 left-0 right-0 border-t bg-background p-4">
        <div className="mx-auto max-w-4xl flex gap-2">
          {isRecording ? (
            <div className="flex-1 flex items-center justify-center gap-3 h-11 sm:h-12 bg-destructive/10 rounded-md px-4">
              <div className="w-3 h-3 bg-destructive rounded-full animate-pulse" />
              <span className="text-sm font-medium text-destructive">Recording {formatTime(recordingTime)}</span>
            </div>
          ) : (
            <Input
              placeholder="Ask me anything about your finances..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSend()}
              disabled={isLoading}
              className="h-11 sm:h-12"
            />
          )}
          <Button 
            onClick={handleVoiceRecord}
            size="icon" 
            variant={isRecording ? "destructive" : "outline"}
            className="h-11 w-11 sm:h-12 sm:w-12 shrink-0"
            disabled={isLoading}
          >
            {isRecording ? (
              <Square className="h-4 w-4 sm:h-5 sm:w-5" />
            ) : (
              <Mic className="h-4 w-4 sm:h-5 sm:w-5" />
            )}
          </Button>
          {!isRecording && (
            <Button 
              onClick={handleSend} 
              size="icon" 
              className="h-11 w-11 sm:h-12 sm:w-12 shrink-0"
              disabled={isLoading || !input.trim()}
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
              ) : (
                <Send className="h-4 w-4 sm:h-5 sm:w-5" />
              )}
            </Button>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default AICompanion;
