import { useState, useEffect } from 'react';
import { BottomNav } from '@/components/BottomNav';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { initAIChatSession, sendAIChatMessage } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id?: number;
  role: 'user' | 'assistant';
  content: string;
  created_at?: string;
}

const AICompanion = () => {
  const { accessToken } = useAuth();
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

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
          <Input
            placeholder="Ask me anything about your finances..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSend()}
            disabled={isLoading}
            className="h-11 sm:h-12"
          />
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
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default AICompanion;
