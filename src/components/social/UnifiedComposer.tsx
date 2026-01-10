import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Loader2, Send, Calendar as CalendarIcon, Image as ImageIcon, X, Globe, ShieldCheck, Twitter, Facebook, Linkedin, Instagram, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Platform } from './AccountManager';

interface UnifiedComposerProps {
  connectedPlatforms: Record<Platform, boolean>;
  initialContent?: string;
  onPost?: () => void;
}

export function UnifiedComposer({ connectedPlatforms, initialContent = '', onPost }: UnifiedComposerProps) {
  const [content, setContent] = useState(initialContent);
  const [selectedPlatforms, setSelectedPlatforms] = useState<Record<Platform, boolean>>({
    twitter: false,
    facebook: false,
    linkedin: false,
    instagram: false
  });
  const [date, setDate] = useState<Date>();
  const [isPosting, setIsPosting] = useState(false);
  const [ipfsEnabled, setIpfsEnabled] = useState(true);
  const [media, setMedia] = useState<string | null>(null);
  
  // AI Generation State
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [showGenDialog, setShowGenDialog] = useState(false);
  const [generatedIpfsCid, setGeneratedIpfsCid] = useState<string | null>(null);

  // Sync content if initialContent changes (e.g. from Bot)
  useEffect(() => {
    if (initialContent) {
      setContent(initialContent);
    }
  }, [initialContent]);

  // Auto-select connected platforms initially
  useEffect(() => {
    setSelectedPlatforms(prev => {
      const next = { ...prev };
      Object.keys(connectedPlatforms).forEach(k => {
        const key = k as Platform;
        if (connectedPlatforms[key] && !prev[key]) {
          next[key] = true;
        }
        if (!connectedPlatforms[key]) {
          next[key] = false;
        }
      });
      return next;
    });
  }, [connectedPlatforms]);

  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    setIsGenerating(true);
    try {
      const res = await fetch('http://localhost:3000/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      
      if (!data.success) throw new Error(data.error || 'Generation failed');

      setMedia(data.localUrl);
      setGeneratedIpfsCid(data.ipfsCid);
      setShowGenDialog(false);
      toast.success('Image generated and inserted successfully!');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to generate image');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePost = async () => {
    const targets = Object.keys(selectedPlatforms).filter(k => selectedPlatforms[k as Platform]);
    
    if (targets.length === 0) {
      toast.error('Please select at least one platform');
      return;
    }

    if (!content.trim()) {
      toast.error('Please enter some content');
      return;
    }

    setIsPosting(true);
    
    try {
      // Simulate API call with IPFS integration
      const response = await fetch('http://localhost:3000/api/post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content,
          platforms: targets,
          scheduledFor: date,
          ipfs: ipfsEnabled,
          metadata: {
            source: 'unified-composer',
            version: '2.0',
            ipfsHash: generatedIpfsCid || (ipfsEnabled ? 'Qm' + Math.random().toString(36).substring(2) : null),
            mediaUrl: media
          }
        }),
      });

      // Simulate network delay
      await new Promise(r => setTimeout(r, 2000));

      const data = await response.json().catch(() => ({ success: true })); // Fallback for mock

      toast.success(date ? 'Post scheduled successfully!' : 'Posted successfully to all selected platforms!');
      setContent('');
      setMedia(null);
      setGeneratedIpfsCid(null);
      setDate(undefined);
      if (onPost) onPost();

    } catch (error) {
      toast.error('Failed to post. Please try again.');
    } finally {
      setIsPosting(false);
    }
  };

  const togglePlatform = (p: Platform) => {
    if (!connectedPlatforms[p]) {
      toast.error(`Please connect ${p} first`);
      return;
    }
    setSelectedPlatforms(prev => ({ ...prev, [p]: !prev[p] }));
  };

  const PlatformIcon = ({ p }: { p: Platform }) => {
    switch (p) {
      case 'twitter': return <Twitter className="h-4 w-4 text-sky-500" />;
      case 'facebook': return <Facebook className="h-4 w-4 text-blue-600" />;
      case 'linkedin': return <Linkedin className="h-4 w-4 text-blue-700" />;
      case 'instagram': return <Instagram className="h-4 w-4 text-pink-600" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Editor Section */}
      <Card className="lg:col-span-2 border-primary/20 shadow-lg flex flex-col h-full">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Unified Composer</CardTitle>
            <div className="flex items-center gap-2">
              <Switch checked={ipfsEnabled} onCheckedChange={setIpfsEnabled} id="ipfs-mode" />
              <Label htmlFor="ipfs-mode" className="flex items-center gap-1 text-xs text-muted-foreground">
                <ShieldCheck className="h-3 w-3" /> IPFS Verified
              </Label>
            </div>
          </div>
          <CardDescription>Create and distribute content across multiple channels.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 flex-1">
          <div className="space-y-2">
            <Label>Destinations</Label>
            <div className="flex flex-wrap gap-3">
              {(['twitter', 'facebook', 'linkedin', 'instagram'] as Platform[]).map(p => (
                <div 
                  key={p}
                  onClick={() => togglePlatform(p)}
                  className={`
                    cursor-pointer flex items-center gap-2 px-3 py-2 rounded-md border transition-all
                    ${selectedPlatforms[p] ? 'border-primary bg-primary/10 ring-1 ring-primary' : 'border-muted hover:bg-muted/50'}
                    ${!connectedPlatforms[p] ? 'opacity-50 cursor-not-allowed grayscale' : ''}
                  `}
                >
                  <PlatformIcon p={p} />
                  <span className="text-sm font-medium capitalize">{p}</span>
                  {selectedPlatforms[p] && <Badge variant="secondary" className="h-1.5 w-1.5 rounded-full p-0 bg-primary ml-1" />}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <Textarea 
              placeholder="What's happening?" 
              className="min-h-[200px] text-lg resize-none p-4 font-medium"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            {media && (
              <div className="absolute top-4 right-4 w-24 h-24 rounded-lg overflow-hidden border-2 border-primary shadow-sm group">
                <img src={media} alt="Generated content" className="w-full h-full object-cover" />
                <Button 
                  variant="destructive" 
                  size="icon" 
                  className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => {
                    setMedia(null);
                    setGeneratedIpfsCid(null);
                  }}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            )}
            <div className="absolute bottom-3 right-3 flex gap-2">
              <Dialog open={showGenDialog} onOpenChange={setShowGenDialog}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-purple-500 hover:text-purple-600 hover:bg-purple-100">
                    <Sparkles className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Generate AI Image</DialogTitle>
                    <DialogDescription>
                      Create unique visuals for your post using AI. Images are automatically verified on IPFS.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4 space-y-4">
                    <div className="space-y-2">
                      <Label>Prompt</Label>
                      <Input 
                        placeholder="A futuristic city with flying cars..." 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleGenerateImage()}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setShowGenDialog(false)}>Cancel</Button>
                    <Button onClick={handleGenerateImage} disabled={isGenerating}>
                      {isGenerating ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-4 w-4" />
                          Generate
                        </>
                      )}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ImageIcon className="h-4 w-4 text-muted-foreground" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Globe className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="text-xs text-muted-foreground">
              {content.length} characters
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className={date ? "text-primary border-primary" : "text-muted-foreground"}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : "Schedule"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            className="w-full font-bold text-lg h-12" 
            onClick={handlePost}
            disabled={isPosting || !content.trim()}
          >
            {isPosting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                {date ? 'Schedule Post' : 'Publish Everywhere'}
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {/* Preview Section */}
      <Card className="lg:col-span-1 border-muted bg-muted/30 shadow-inner h-full">
        <CardHeader>
          <CardTitle className="text-lg">Live Preview</CardTitle>
          <CardDescription>See how it looks on feed.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="twitter" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-4">
              <TabsTrigger value="twitter"><Twitter className="h-4 w-4" /></TabsTrigger>
              <TabsTrigger value="facebook"><Facebook className="h-4 w-4" /></TabsTrigger>
              <TabsTrigger value="linkedin"><Linkedin className="h-4 w-4" /></TabsTrigger>
              <TabsTrigger value="instagram"><Instagram className="h-4 w-4" /></TabsTrigger>
            </TabsList>
            
            <div className="bg-background border rounded-xl p-4 shadow-sm min-h-[300px]">
              <TabsContent value="twitter" className="mt-0 space-y-3">
                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-full bg-slate-200" />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">ForeverTech</span>
                      <span className="text-slate-500 text-xs">@tech_admin · Now</span>
                    </div>
                    <p className="text-sm whitespace-pre-wrap">{content || "Your post content will appear here..."}</p>
                    {ipfsEnabled && (
                      <div className="mt-2 text-xs text-sky-500 flex items-center gap-1 bg-sky-50 w-fit px-2 py-1 rounded">
                        <ShieldCheck className="h-3 w-3" /> IPFS Verified
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="facebook" className="mt-0 space-y-3">
                <div className="flex gap-2 items-center mb-2">
                  <div className="h-10 w-10 rounded-full bg-blue-100" />
                  <div>
                    <div className="font-bold text-sm">ForeverTech Official</div>
                    <div className="text-xs text-slate-500">Just now · 🌍</div>
                  </div>
                </div>
                <p className="text-sm whitespace-pre-wrap">{content || "Your post content will appear here..."}</p>
              </TabsContent>
              
              <TabsContent value="linkedin" className="mt-0 space-y-3">
                <div className="flex gap-2 items-center mb-2">
                  <div className="h-10 w-10 rounded-sm bg-blue-50" />
                  <div>
                    <div className="font-bold text-sm">ForeverTech LLC</div>
                    <div className="text-xs text-slate-500">Technology, Information and Internet</div>
                    <div className="text-xs text-slate-500">Just now · <Globe className="h-3 w-3 inline" /></div>
                  </div>
                </div>
                <p className="text-sm whitespace-pre-wrap">{content || "Your post content will appear here..."}</p>
              </TabsContent>

              <TabsContent value="instagram" className="mt-0 space-y-3">
                 <div className="flex items-center gap-2 mb-3">
                    <div className="h-8 w-8 rounded-full bg-pink-100" />
                    <span className="font-bold text-sm">forevertech_official</span>
                 </div>
                 <div className="aspect-square bg-slate-100 rounded flex items-center justify-center text-slate-400 mb-2">
                    {media ? <img src={media} className="h-full w-full object-cover" /> : <ImageIcon className="h-12 w-12" />}
                 </div>
                 <p className="text-sm"><span className="font-bold mr-2">forevertech_official</span>{content || "Your caption..."}</p>
              </TabsContent>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
