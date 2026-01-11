import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, ThumbsUp, ShieldCheck, Send, Loader2, Bot } from 'lucide-react';
import { toast } from 'sonner';

interface Comment {
  id: number;
  author: string;
  avatar: string;
  content: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  reputation: number;
  timestamp: string;
  replies?: Comment[];
}

const mockComments: Comment[] = [
  {
    id: 100,
    author: "Web3Enthusiast",
    avatar: "W3",
    content: "This is exactly what the decentralized web needs! 🚀 Great work ForeverTech!",
    sentiment: 'positive',
    reputation: 85,
    timestamp: "Just now",
    replies: []
  },
  {
    id: 1,
    author: "Alice Cooper",
    avatar: "AC",
    content: "This new feature is absolutely game-changing! Can't wait to see how it evolves.",
    sentiment: 'positive',
    reputation: 98,
    timestamp: "2 mins ago",
    replies: [
      {
        id: 11,
        author: "Forever Bot",
        avatar: "FB",
        content: "Thanks Alice! We worked hard on this one.",
        sentiment: 'positive',
        reputation: 100,
        timestamp: "1 min ago"
      }
    ]
  },
  {
    id: 2,
    author: "Bob Smith",
    avatar: "BS",
    content: "I'm experiencing some lag when loading the dashboard. Anyone else?",
    sentiment: 'negative',
    reputation: 45,
    timestamp: "15 mins ago"
  }
];

export function PostInteractionCenter() {
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [typingCommentId, setTypingCommentId] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [comments, typingCommentId]);

  const getSentimentColor = (sentiment: string) => {
    switch(sentiment) {
      case 'positive': return 'text-green-500 bg-green-500/10';
      case 'negative': return 'text-red-500 bg-red-500/10';
      default: return 'text-blue-500 bg-blue-500/10';
    }
  };

  const generateBotResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes('help') || lowerInput.includes('support')) {
      return "I'm here to help! Could you please provide more details about the issue you're facing?";
    }
    if (lowerInput.includes('price') || lowerInput.includes('cost')) {
      return "Our pricing plans are flexible. You can view them on the subscription page.";
    }
    if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
      return "Hello there! How can I assist you today?";
    }
    if (lowerInput.includes('bug') || lowerInput.includes('error')) {
      return "Thanks for reporting this. I've flagged it for our engineering team to investigate.";
    }
    return "Thanks for your comment! We appreciate your feedback.";
  };

  const handleSendComment = async () => {
    if (!inputText.trim()) return;

    const newCommentId = Date.now();
    const userComment: Comment = {
      id: newCommentId,
      author: "You",
      avatar: "YO",
      content: inputText,
      sentiment: 'neutral',
      reputation: 50,
      timestamp: "Just now",
      replies: []
    };

    setComments(prev => [...prev, userComment]);
    const currentInput = inputText;
    setInputText('');
    setIsProcessing(true);
    setTypingCommentId(newCommentId);

    // Simulate network delay and processing
    setTimeout(() => {
      const botResponse = generateBotResponse(currentInput);
      
      const botReply: Comment = {
        id: Date.now() + 1,
        author: "Forever Bot",
        avatar: "FB",
        content: botResponse,
        sentiment: 'positive',
        reputation: 100,
        timestamp: "Just now"
      };

      setComments(prev => prev.map(c => {
        if (c.id === newCommentId) {
          return {
            ...c,
            replies: [...(c.replies || []), botReply]
          };
        }
        return c;
      }));
      
      setIsProcessing(false);
      setTypingCommentId(null);
      toast.success('Auto-reply generated');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <Card className="border-primary/20 flex flex-col h-[600px]">
        <CardHeader className="flex-none">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Interaction Center</CardTitle>
              <CardDescription>Real-time community engagement monitoring</CardDescription>
            </div>
            <Badge variant="outline" className="animate-pulse-glow border-primary text-primary">
              Live Updates
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto pr-4 custom-scrollbar">
          <div className="space-y-6">
            {comments.map((comment) => (
              <div key={comment.id} className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                <div className="flex gap-4 p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors">
                  <Avatar>
                    <AvatarFallback>{comment.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{comment.author}</span>
                        <Badge variant="secondary" className="text-xs">
                          Rep: {comment.reputation}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                      </div>
                      <Badge className={getSentimentColor(comment.sentiment)}>
                        {comment.sentiment}
                      </Badge>
                    </div>
                    <p className="text-sm">{comment.content}</p>
                    <div className="flex items-center gap-4 pt-2">
                      <Button variant="ghost" size="sm" className="h-8 gap-2">
                        <MessageSquare className="h-4 w-4" /> Reply
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 gap-2">
                        <ThumbsUp className="h-4 w-4" /> Like
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 gap-2">
                        <ShieldCheck className="h-4 w-4" /> Moderate
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Nested Replies */}
                {comment.replies?.map((reply) => (
                  <div key={reply.id} className="ml-12 flex gap-4 p-4 rounded-lg border bg-muted/30 animate-in fade-in slide-in-from-bottom-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className={reply.author === 'Forever Bot' ? 'bg-primary text-primary-foreground' : ''}>
                        {reply.author === 'Forever Bot' ? <Bot className="h-4 w-4" /> : reply.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm">{reply.author}</span>
                          {reply.author === 'Forever Bot' && (
                             <Badge className="bg-primary/20 text-primary hover:bg-primary/30 text-[10px] h-5">
                               Automated
                             </Badge>
                          )}
                          <span className="text-xs text-muted-foreground">{reply.timestamp}</span>
                        </div>
                      </div>
                      <p className="text-sm">{reply.content}</p>
                    </div>
                  </div>
                ))}
                
                {/* Typing Indicator for this comment thread */}
                {typingCommentId === comment.id && (
                  <div className="ml-12 flex gap-4 p-4 rounded-lg border bg-muted/10 animate-pulse">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/50 text-primary-foreground">
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 flex items-center gap-1">
                      <span className="text-xs text-muted-foreground">Bot is typing</span>
                      <span className="flex gap-1">
                        <span className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce"></span>
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </CardContent>
        <CardFooter className="flex-none pt-4 border-t">
          <div className="w-full space-y-2">
             <div className="flex gap-2">
               <Textarea 
                 placeholder="Type a comment to test auto-reply..." 
                 className="min-h-[60px] resize-none"
                 value={inputText}
                 onChange={(e) => setInputText(e.target.value)}
                 onKeyDown={(e) => {
                   if (e.key === 'Enter' && !e.shiftKey) {
                     e.preventDefault();
                     handleSendComment();
                   }
                 }}
               />
               <Button 
                 className="h-[60px] w-[60px] shrink-0" 
                 onClick={handleSendComment}
                 disabled={!inputText.trim() || isProcessing}
               >
                 {isProcessing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
               </Button>
             </div>
             <p className="text-xs text-muted-foreground">
               Type a comment above to simulate a user interaction. The bot will automatically reply.
             </p>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
