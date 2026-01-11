import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Rss, Globe, Twitter, Youtube, Instagram, Loader2, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface Source {
  id: string;
  name: string;
  type: 'rss' | 'twitter' | 'youtube' | 'instagram' | 'webhook';
  url: string;
  status: 'active' | 'error' | 'pending';
  lastSync: string;
  frequency: string;
}

export function ContentSources() {
  const [sources, setSources] = useState<Source[]>([
    {
      id: '1',
      name: 'TechCrunch RSS',
      type: 'rss',
      url: 'https://techcrunch.com/feed/',
      status: 'active',
      lastSync: '2 mins ago',
      frequency: 'Every 5 mins'
    },
    {
      id: '2',
      name: 'Competitor Tweets',
      type: 'twitter',
      url: '@competitor_hq',
      status: 'active',
      lastSync: '10 mins ago',
      frequency: 'Real-time'
    }
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [newType, setNewType] = useState('rss');

  const handleAddSource = () => {
    if (!newUrl) return;
    setIsAdding(true);
    
    // Simulate API call
    setTimeout(() => {
      setSources(prev => [...prev, {
        id: Date.now().toString(),
        name: `New ${newType.toUpperCase()} Source`,
        type: newType as Source['type'],
        url: newUrl,
        status: 'active',
        lastSync: 'Just now',
        frequency: 'Every 15 mins'
      }]);
      setNewUrl('');
      setIsAdding(false);
      toast.success('Source added successfully');
    }, 1500);
  };

  const removeSource = (id: string) => {
    setSources(prev => prev.filter(s => s.id !== id));
    toast.success('Source removed');
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'rss': return <Rss className="h-4 w-4 text-orange-500" />;
      case 'twitter': return <Twitter className="h-4 w-4 text-blue-400" />;
      case 'youtube': return <Youtube className="h-4 w-4 text-red-500" />;
      case 'instagram': return <Instagram className="h-4 w-4 text-pink-500" />;
      default: return <Globe className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sources.length}</div>
            <p className="text-xs text-muted-foreground">Monitoring in real-time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Items Captured</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,284</div>
            <p className="text-xs text-muted-foreground">+124 today</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Processing Latency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">1.2s</div>
            <p className="text-xs text-muted-foreground">Average capture time</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Content Ingestion Pipeline</CardTitle>
          <CardDescription>Configure sources for automated content capture and repurposing.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-4 items-end border-b pb-6">
            <div className="space-y-2 flex-1">
              <Label>Source URL / Handle</Label>
              <Input 
                placeholder="https://example.com/feed or @username" 
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
              />
            </div>
            <div className="space-y-2 w-[200px]">
              <Label>Type</Label>
              <Select value={newType} onValueChange={setNewType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rss">RSS Feed</SelectItem>
                  <SelectItem value="twitter">Twitter/X Profile</SelectItem>
                  <SelectItem value="youtube">YouTube Channel</SelectItem>
                  <SelectItem value="instagram">Instagram Profile</SelectItem>
                  <SelectItem value="webhook">Custom Webhook</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleAddSource} disabled={isAdding}>
              {isAdding ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4 mr-2" />}
              Add Source
            </Button>
          </div>

          <div className="space-y-4">
            {sources.map(source => (
              <div key={source.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-background rounded-full border shadow-sm">
                    {getTypeIcon(source.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold">{source.name}</h4>
                      <Badge variant={source.status === 'active' ? 'default' : 'destructive'} className="text-[10px] h-5">
                        {source.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{source.url}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right hidden md:block">
                    <p className="text-sm font-medium">{source.frequency}</p>
                    <p className="text-xs text-muted-foreground">Last sync: {source.lastSync}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => removeSource(source.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
