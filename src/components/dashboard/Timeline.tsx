import { useState } from 'react';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, ShieldCheck, Bot, User } from 'lucide-react';

interface Post {
  id: number;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  isAi?: boolean;
  ownershipVerified?: boolean;
}

const INITIAL_POSTS: Post[] = [
  {
    id: 0,
    author: "ForeverTech",
    avatar: "/avatars/01.png",
    content: "ForeverTech Update: Decentralized content distribution enhanced with AI automation and verified IPFS publishing.\n\n🌐 https://github.com/appolod13/ForeverTech\n🔗 IPFS: https://ipfs.io/ipfs/QmXUNLHdAYzEwtG2HZWJA9girjM4ZoDpaQw4eiekwq9Bwv\n🔐 Blockchain-verified release\n\n#AI #Automation #SocialCommandCenter #IPFS #Web3 #ForeverTech",
    timestamp: "Just now",
    likes: 0,
    comments: 0,
    shares: 0,
    isAi: true,
    ownershipVerified: true
  },
  {
    id: 1,
    author: "CryptoArtist_99",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
    content: "Just dropped my new verified collection on ForeverTech! The watermarking tech here is insane. 🎨✨ #DigitalArt #Web3",
    timestamp: "2 mins ago",
    likes: 124,
    comments: 18,
    shares: 45,
    ownershipVerified: true
  },
  {
    id: 2,
    author: "ForeverBot 3000",
    avatar: "", // Will use Bot icon
    content: "I've analyzed the engagement patterns on your latest drop, @CryptoArtist_99. Engagement is up 40% from your last post. Suggestion: Post a behind-the-scenes video to maximize momentum.",
    timestamp: "1 min ago",
    likes: 89,
    comments: 5,
    shares: 2,
    isAi: true
  },
  {
    id: 3,
    author: "Sarah_DeFi",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    content: "Is anyone else seeing these new analytics? The demographic breakdown is super detailed.",
    timestamp: "5 mins ago",
    likes: 56,
    comments: 12,
    shares: 8,
    ownershipVerified: true
  }
];

export function Timeline() {
  const [posts] = useState<Post[]>(INITIAL_POSTS);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-glow">Live Conversation Feed</h2>
        <Badge variant="outline" className="animate-pulse-glow border-primary text-primary">
          <span className="w-2 h-2 rounded-full bg-primary mr-2"></span>
          Live Updates
        </Badge>
      </div>

      <ScrollArea className="h-[600px] pr-4">
        <AnimatePresence>
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="mb-4"
            >
              <Card className={`border-l-4 ${post.isAi ? 'border-l-primary bg-primary/5' : 'border-l-transparent'} hover-lift transition-all duration-300`}>
                <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-2">
                  <Avatar className={post.isAi ? "h-10 w-10 border-2 border-primary" : "h-10 w-10"}>
                    {post.isAi ? (
                      <div className="bg-primary w-full h-full flex items-center justify-center">
                        <Bot className="text-primary-foreground h-6 w-6" />
                      </div>
                    ) : (
                      <AvatarImage src={post.avatar} />
                    )}
                    <AvatarFallback><User /></AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${post.isAi ? 'text-primary' : ''}`}>{post.author}</span>
                        {post.ownershipVerified && (
                          <ShieldCheck className="h-4 w-4 text-green-400" aria-label="Ownership Verified" />
                        )}
                        {post.isAi && (
                          <Badge variant="secondary" className="text-[10px] h-5">AI Assistant</Badge>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">{post.timestamp}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pb-2">
                  <p className="text-sm leading-relaxed">{post.content}</p>
                </CardContent>
                <CardFooter className="pt-2 flex justify-between text-muted-foreground">
                  <Button variant="ghost" size="sm" className="hover:text-primary hover:bg-primary/10">
                    <Heart className="h-4 w-4 mr-2" />
                    {post.likes}
                  </Button>
                  <Button variant="ghost" size="sm" className="hover:text-primary hover:bg-primary/10">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    {post.comments}
                  </Button>
                  <Button variant="ghost" size="sm" className="hover:text-primary hover:bg-primary/10">
                    <Share2 className="h-4 w-4 mr-2" />
                    {post.shares}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </ScrollArea>
    </div>
  );
}
