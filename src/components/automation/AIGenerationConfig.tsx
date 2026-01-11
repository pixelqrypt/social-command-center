import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BrainCircuit, Sparkles, Wand2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';

export function AIGenerationConfig() {
  const [creativity, setCreativity] = useState([0.7]);
  const [variations, setVariations] = useState([3]);
  
  const handleSave = () => {
    toast.success('AI Configuration saved successfully');
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="md:col-span-2">
        <CardHeader>
          <div className="flex items-center gap-2">
            <BrainCircuit className="h-6 w-6 text-primary" />
            <div>
              <CardTitle>AI Content Engine</CardTitle>
              <CardDescription>Configure how the AI repurposes and generates content.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="general">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="general">General Settings</TabsTrigger>
              <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
              <TabsTrigger value="voice">Brand Voice</TabsTrigger>
              <TabsTrigger value="models">Models & API</TabsTrigger>
            </TabsList>

            <TabsContent value="campaigns" className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Active Campaign Strategy</Label>
                  <Select defaultValue="futuristic">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard Daily Mix</SelectItem>
                      <SelectItem value="futuristic">Futuristic City (2050 Vision)</SelectItem>
                      <SelectItem value="product">Product Launch</SelectItem>
                      <SelectItem value="event">Event Promotion</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-4 border rounded-lg bg-blue-50/50 dark:bg-blue-900/20">
                  <h4 className="font-semibold mb-2 text-blue-700 dark:text-blue-300 flex items-center gap-2">
                    <Sparkles className="h-4 w-4" /> 
                    Futuristic City Campaign Active
                  </h4>
                  <ul className="text-sm space-y-2 text-muted-foreground">
                    <li>• <strong>Visuals:</strong> 4K Photorealistic Megastructures, Biophilic Design</li>
                    <li>• <strong>Themes:</strong> Flying vehicles, Hyperloops, Holographic Interfaces</li>
                    <li>• <strong>Hashtags:</strong> #FutureCities #SmartUrbanism #TechMetropolis</li>
                    <li>• <strong>Schedule:</strong> Optimized for high-tech audience timezones</li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="general" className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Creativity Level</Label>
                    <p className="text-sm text-muted-foreground">
                      Higher values produce more creative but less predictable results.
                    </p>
                  </div>
                  <div className="w-[200px] flex items-center gap-4">
                    <span className="text-sm font-medium">{creativity[0]}</span>
                    <Slider 
                      value={creativity} 
                      onValueChange={setCreativity} 
                      max={1} 
                      step={0.1} 
                      className="flex-1"
                    />
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Variations per Post</Label>
                    <p className="text-sm text-muted-foreground">
                      Number of unique versions to generate for each source item.
                    </p>
                  </div>
                  <div className="w-[200px] flex items-center gap-4">
                    <span className="text-sm font-medium">{variations[0]}</span>
                    <Slider 
                      value={variations} 
                      onValueChange={setVariations} 
                      max={10} 
                      step={1} 
                      className="flex-1"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div className="space-y-0.5">
                    <Label className="text-base">Auto-Hashtagging</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically generate relevant hashtags based on content.
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Emoji Enhancement</Label>
                    <p className="text-sm text-muted-foreground">
                      Add relevant emojis to increase engagement.
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="voice" className="space-y-6">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label>Tone of Voice</Label>
                  <Select defaultValue="professional">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional & Authoritative</SelectItem>
                      <SelectItem value="casual">Casual & Friendly</SelectItem>
                      <SelectItem value="witty">Witty & Humorous</SelectItem>
                      <SelectItem value="urgent">Urgent & Exciting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Content Length</Label>
                  <Select defaultValue="medium">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="short">Short & Punchy</SelectItem>
                      <SelectItem value="medium">Balanced (Standard)</SelectItem>
                      <SelectItem value="long">Detailed & Informative</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="models" className="space-y-6">
              <div className="grid gap-4">
                <div className="p-4 border rounded-lg bg-muted/50">
                  <h4 className="font-semibold mb-2">Connected Models</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span>GPT-4 (OpenAI)</span>
                      <Badge className="bg-green-500">Active</Badge>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span>Claude 3 Opus (Anthropic)</span>
                      <Badge variant="outline">Standby</Badge>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span>Groq (Llama 3)</span>
                      <Badge className="bg-green-500">Fast Mode</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="flex justify-end mt-6">
            <Button onClick={handleSave} className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Save Configuration
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Preview Card */}
      <Card className="bg-slate-900 text-white border-slate-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Sparkles className="h-4 w-4 text-purple-400" />
            Live Preview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs text-slate-400">Original Content (TechCrunch)</p>
            <div className="p-3 rounded bg-slate-800 text-sm">
              "Apple announces new VR headset with 4K displays and M3 chip integration, starting at $3,499."
            </div>
          </div>
          
          <div className="flex justify-center">
            <Wand2 className="h-5 w-5 text-slate-500" />
          </div>

          <div className="space-y-2">
            <p className="text-xs text-slate-400">Generated Variation (Twitter)</p>
            <div className="p-3 rounded bg-slate-800 text-sm border border-purple-500/30">
              "The future is here! 🕶️ Apple just dropped the Vision Pro 2 featuring M3 power and insane 4K displays. 
              
              Is it worth the $3.5k price tag? 🤔 Let us know your thoughts! 👇
              
              #Apple #TechNews #VR #VisionPro"
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
           <CardTitle>Optimization Stats</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
           <div className="flex justify-between items-center">
             <span className="text-sm">Engagement Uplift</span>
             <span className="font-bold text-green-600">+45%</span>
           </div>
           <div className="flex justify-between items-center">
             <span className="text-sm">Time Saved</span>
             <span className="font-bold">12hrs/week</span>
           </div>
           <div className="flex justify-between items-center">
             <span className="text-sm">Brand Consistency</span>
             <span className="font-bold text-blue-600">98.5%</span>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
