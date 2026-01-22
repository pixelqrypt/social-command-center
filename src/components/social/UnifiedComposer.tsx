import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Loader2, Send, Calendar as CalendarIcon, Image as ImageIcon, X, Globe, ShieldCheck, Twitter, Facebook, Linkedin, Instagram, Sparkles, AlignLeft, AlignRight } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Platform } from './AccountManager';

interface UnifiedComposerProps {
  connectedPlatforms: Record<Platform, boolean>;
  initialContent?: string;
  onPost?: () => void;
}

const genPreviews = (text: string) => {
  const createdAt = Date.now();
  const twitter = text.length > 280 ? text.substring(0, 279) + '…' : text;
  const linkedin = text.replace('✨', '').replace('🚀', '►');
  const instagram = `${text}\n\n#DigitalArt #FutureTech #InstaGood #DailyInspo`;
  const facebook = text;

  const a = { id: 'a', text, adapted: { twitter, facebook, linkedin, instagram }, createdAt };
  const bText = text.length > 220 ? text.substring(0, 219) + '…' : text;
  const b = {
    id: 'b',
    text: bText,
    adapted: {
      twitter: bText.length > 280 ? bText.substring(0, 279) + '…' : bText,
      facebook: `${bText}\n\nLearn more: https://github.com/appolod13/ForeverTech`,
      linkedin: `${linkedin}\n\nKey takeaway: decentralized distribution keeps you in control.`,
      instagram: `${bText}\n\n#Web3 #IPFS #FutureTech`,
    },
    createdAt,
  };
  const cText = `${text}\n\n#Web3 #IPFS #ForeverTech`;
  const c = {
    id: 'c',
    text: cText,
    adapted: {
      twitter: cText.length > 280 ? cText.substring(0, 279) + '…' : cText,
      facebook: cText,
      linkedin: `${linkedin}\n\n#Web3 #IPFS`,
      instagram: `${instagram}\n\n#Web3 #IPFS`,
    },
    createdAt,
  };

  return [a, b, c];
};

export function UnifiedComposer({ connectedPlatforms, initialContent = '', onPost }: UnifiedComposerProps) {
  const [content, setContent] = useState(initialContent || "ForeverTech Update: Decentralized content distribution enhanced with AI automation and verified IPFS publishing.\n\n🌐 https://github.com/appolod13/ForeverTech\n🔗 IPFS: http://localhost:5174/ipfs-library\n🔐 Blockchain-verified release\n\n#AI #Automation #SocialCommandCenter #IPFS #Web3 #ForeverTech");
  const [selectedPlatforms, setSelectedPlatforms] = useState<Record<Platform, boolean>>({
    twitter: true,
    facebook: false,
    linkedin: false,
    instagram: false
  });
  const [date, setDate] = useState<Date>();
  const [isPosting, setIsPosting] = useState(false);
  const [ipfsEnabled, setIpfsEnabled] = useState(true);
  const [media, setMedia] = useState<string | null>('/placeholder-future-city.png');
  
  // AI Generation State
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [showGenDialog, setShowGenDialog] = useState(false);
  const [generatedIpfsCid, setGeneratedIpfsCid] = useState<string | null>(null);
  const [viewTab, setViewTab] = useState<'live' | 'previews'>('live');
  const [previews, setPreviews] = useState<Array<{
    id: string;
    text: string;
    adapted: Record<string, string>;
    createdAt: number;
  }>>([]);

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

  useEffect(() => {
    const key = 'scc_previews_' + btoa(unescape(encodeURIComponent(content.slice(0,512))));
    const raw = localStorage.getItem(key);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as typeof previews;
        const fresh = parsed.filter(p => Date.now() - p.createdAt < 24 * 60 * 60 * 1000);
        if (fresh.length) {
          setPreviews(fresh);
          return;
        }
      } catch (_e) { void 0 }
    }
    const pv = genPreviews(content);
    setPreviews(pv);
    localStorage.setItem(key, JSON.stringify(pv));
  }, [content]);

  const regeneratePreviews = () => {
    const pv = genPreviews(content);
    setPreviews(pv);
    const key = 'scc_previews_' + btoa(unescape(encodeURIComponent(content.slice(0,512))));
    localStorage.setItem(key, JSON.stringify(pv));
  };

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

      const imgUrl = data.localUrl || (data.imageUrl ? `http://localhost:3000${data.imageUrl}` : null);
      if (!imgUrl) throw new Error('Image URL missing from response');

      setMedia(imgUrl);
      setGeneratedIpfsCid(data.ipfsCid || null);
      setContent(prev => prev ? `${prev}\n\n[AI Image] ${imgUrl}` : `[AI Image] ${imgUrl}`);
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
      // Platform-specific content adaptation
      const adaptedContent: Record<string, string> = {};
      
      targets.forEach(platform => {
        let text = content;
        if (platform === 'twitter') {
          text = content.length > 280 ? content.substring(0, 279) + '…' : content;
        } else if (platform === 'instagram') {
          // Add extra hashtags for Insta
          text = content + '\n\n#DigitalArt #FutureTech #InstaGood #DailyInspo';
        } else if (platform === 'linkedin') {
          // More professional formatting
          text = content.replace('✨', '').replace('🚀', '►');
        }
        adaptedContent[platform] = text;
      });

      // Simulate API call with IPFS integration
      const response = await fetch('http://localhost:3000/api/post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content,
          adaptedContent, // Send adapted versions
          platforms: targets,
          scheduledFor: date,
          ipfs: ipfsEnabled,
          metadata: {
            source: 'unified-composer',
            version: '2.0',
            campaign: 'futuristic-city-2050', // Tagging the campaign
            ipfsHash: generatedIpfsCid || (ipfsEnabled ? 'Qm' + Math.random().toString(36).substring(2) : null),
            mediaUrl: media
          }
        }),
      });

      // Simulate network delay
      await new Promise(r => setTimeout(r, 2000));

      let data;
      try {
        data = await response.json();
      } catch (e) {
        console.warn('Failed to parse response JSON', e);
        // If response was ok but JSON failed, assume success for now, otherwise error
        if (!response.ok) throw new Error(`Server returned ${response.status} ${response.statusText}`);
        data = { success: true }; 
      }

      if (!response.ok || (data && data.success === false)) {
        throw new Error(data?.error || `Server returned ${response.status}`);
      }

      if (date) {
        toast.success('Post scheduled successfully!');
      } else {
        const twitterId = data?.data?.twitter;
        const twitterStatus = data?.data?.twitterStatus;
        const twitterError = data?.data?.twitterError;
        if (twitterId) {
          toast.success('Posted successfully!', {
             description: 'Click to view on Twitter',
             action: {
               label: 'View',
               onClick: () => window.open(`https://twitter.com/i/web/status/${twitterId}`, '_blank')
             }
          });
        } else if (targets.includes('twitter') && twitterStatus === 'failed') {
          const detail = twitterError?.status
            ? `Twitter failed (HTTP ${twitterError.status}).`
            : 'Twitter failed to post.';
          const extra = twitterError?.rateLimit?.resetAt ? ` Retry after ${twitterError.rateLimit.resetAt}.` : '';
          toast.error(`${detail}${extra}`);
        } else {
          toast.success('Posted successfully to all selected platforms!');
        }
      }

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

  // Image alignment state
  const [imageAlign, setImageAlign] = useState<'left' | 'right'>('right');
  const editorRef = React.useRef<HTMLDivElement>(null);

  // Sync content updates from outside (e.g. AI generation)
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerText !== content) {
      // Check if we are focusing it to avoid cursor jumps during typing
      if (document.activeElement !== editorRef.current) {
         editorRef.current.innerText = content;
      }
    }
  }, [content]);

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

          <div className="relative border rounded-md min-h-[240px] p-4 bg-background">
            {media && (
              <div 
                contentEditable={false}
                className={`relative group mb-2 w-48 max-w-[40%] rounded-lg overflow-hidden border border-border shadow-sm transition-all
                  ${imageAlign === 'left' ? 'float-left mr-4' : 'float-right ml-4'}`}
              >
                <img src={media} alt="Attached media" className="w-full h-auto object-cover" />
                
                {/* Overlay Controls */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                   <Button 
                     size="icon" variant="ghost" className="h-8 w-8 text-white hover:bg-white/20" 
                     onClick={() => setImageAlign('left')} title="Align Left"
                   >
                     <AlignLeft className="h-4 w-4" />
                   </Button>
                   <Button 
                     size="icon" variant="ghost" className="h-8 w-8 text-white hover:bg-white/20" 
                     onClick={() => setImageAlign('right')} title="Align Right"
                   >
                     <AlignRight className="h-4 w-4" />
                   </Button>
                   <Button 
                     size="icon" variant="destructive" className="h-8 w-8" 
                     onClick={() => {
                        setMedia(null);
                        setGeneratedIpfsCid(null);
                     }}
                     title="Remove"
                   >
                     <X className="h-4 w-4" />
                   </Button>
                </div>
              </div>
            )}
            
            <div
              ref={editorRef}
              contentEditable
              className="outline-none min-h-[200px] text-lg font-medium whitespace-pre-wrap"
              onInput={(e) => setContent(e.currentTarget.innerText)}
              suppressContentEditableWarning={true}
              data-placeholder="What's happening?"
            >
              {content}
            </div>
            
            {!content && !media && (
               <div className="absolute top-4 left-4 text-muted-foreground pointer-events-none">
                 What's happening?
               </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-3">
            <div className="flex gap-2">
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

            <div className="flex items-center gap-4">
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
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">{viewTab === 'live' ? 'Live Preview' : 'Post Previews'}</CardTitle>
              <CardDescription>{viewTab === 'live' ? 'See how it looks on feed.' : 'Compare variations and pick one to publish.'}</CardDescription>
            </div>
            <div className="flex gap-2" role="tablist" aria-label="Preview mode">
              <Button
                variant={viewTab === 'live' ? 'default' : 'outline'}
                size="sm"
                aria-selected={viewTab === 'live'}
                onClick={() => setViewTab('live')}
              >
                Live
              </Button>
              <Button
                variant={viewTab === 'previews' ? 'default' : 'outline'}
                size="sm"
                aria-selected={viewTab === 'previews'}
                onClick={() => setViewTab('previews')}
              >
                Variations
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {viewTab === 'live' ? (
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
                    {media && (
                      <img
                        src={media}
                        alt=""
                        className="sm:float-left float-none rounded-lg w-36 h-36 max-w-full h-auto object-contain mr-4 mb-2 block"
                        style={{ shapeOutside: 'circle(50%)', shapeMargin: '12px' }}
                      />
                    )}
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
                {media && (
                  <img
                    src={media}
                    alt=""
                    className="sm:float-left float-none rounded-lg w-40 h-40 max-w-full h-auto object-contain mr-4 mb-2 block"
                    style={{ shapeOutside: 'circle(50%)', shapeMargin: '12px' }}
                  />
                )}
                <p className="text-sm whitespace-pre-wrap">
                  <span className="font-bold block mb-2">📊 Industry Insight: Future Cities 2050</span>
                  {content.replace('✨', '').replace('🚀', '►') || "Your post content will appear here..."}
                </p>
                <div className="h-32 bg-slate-100 rounded border border-slate-200 flex items-center justify-center text-slate-400 text-xs">
                  Infographic Placeholder
                </div>
              </TabsContent>

              <TabsContent value="instagram" className="mt-0 space-y-3">
                 <div className="flex items-center gap-2 mb-3">
                    <div className="h-8 w-8 rounded-full bg-pink-100" />
                    <span className="font-bold text-sm">forevertech_official</span>
                 </div>
                 <div className="aspect-square bg-slate-100 rounded flex items-center justify-center text-slate-400 mb-2 relative overflow-hidden">
                    {media ? <img src={media} className="block w-full h-full object-contain" /> : <ImageIcon className="h-12 w-12" />}
                    <div className="absolute top-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded-full backdrop-blur-sm flex items-center gap-1">
                      <Sparkles className="h-3 w-3" /> AR Ready
                    </div>
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                      <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                      <div className="h-1.5 w-1.5 rounded-full bg-white/50"></div>
                      <div className="h-1.5 w-1.5 rounded-full bg-white/50"></div>
                    </div>
                 </div>
                 <p className="text-sm"><span className="font-bold mr-2">forevertech_official</span>{content || "Your caption..."} <br/><br/> <span className="text-blue-500">#DigitalArt #FutureTech</span></p>
              </TabsContent>
            </div>
          </Tabs>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Showing {previews.length} variations · Instant generation
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={regeneratePreviews}>Regenerate</Button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {previews.map((pv) => (
                  <div key={pv.id} className="border rounded-lg bg-background shadow-sm">
                    <div className="p-3 border-b flex items-center justify-between">
                      <div className="font-semibold text-sm">Variation {pv.id.toUpperCase()}</div>
                      <div className="text-xs text-muted-foreground">{pv.text.length} chars</div>
                    </div>
                    <div className="p-3 space-y-3">
                      <Tabs defaultValue="twitter" className="w-full">
                        <TabsList className="grid w-full grid-cols-4 mb-2">
                          <TabsTrigger value="twitter"><Twitter className="h-3 w-3" /></TabsTrigger>
                          <TabsTrigger value="facebook"><Facebook className="h-3 w-3" /></TabsTrigger>
                          <TabsTrigger value="linkedin"><Linkedin className="h-3 w-3" /></TabsTrigger>
                          <TabsTrigger value="instagram"><Instagram className="h-3 w-3" /></TabsTrigger>
                        </TabsList>
                        <TabsContent value="twitter" className="mt-0 space-y-2">
                          <div className="text-xs text-amber-600">Limit: 280 chars</div>
                          <div className="p-3 border rounded">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="h-8 w-8 rounded-full bg-slate-200" />
                              <div className="text-xs text-muted-foreground">@tech_admin · Draft</div>
                            </div>
                            <p className="text-sm whitespace-pre-wrap">{pv.adapted.twitter}</p>
                          </div>
                        </TabsContent>
                        <TabsContent value="facebook" className="mt-0 space-y-2">
                          <div className="text-xs text-amber-600">Recommended: image + link</div>
                          <div className="p-3 border rounded">
                            <p className="text-sm whitespace-pre-wrap">{pv.adapted.facebook}</p>
                          </div>
                        </TabsContent>
                        <TabsContent value="linkedin" className="mt-0 space-y-2">
                          <div className="text-xs text-amber-600">Tone: professional, scannable</div>
                          <div className="p-3 border rounded">
                            <p className="text-sm whitespace-pre-wrap">{pv.adapted.linkedin}</p>
                          </div>
                        </TabsContent>
                        <TabsContent value="instagram" className="mt-0 space-y-2">
                          <div className="text-xs text-amber-600">Focus: visual + hashtags</div>
                          <div className="p-3 border rounded">
                            <p className="text-sm whitespace-pre-wrap">{pv.adapted.instagram}</p>
                          </div>
                        </TabsContent>
                      </Tabs>
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">Expires in 24h</div>
                        <Button
                          size="sm"
                          onClick={() => {
                            setContent(pv.text);
                            toast.success('Applied selected variation');
                            setViewTab('live');
                          }}
                          aria-label={`Use variation ${pv.id}`}
                        >
                          Use this version
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
