import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  File, 
  Upload, 
  Search, 
  Copy, 
  Check, 
  Share2, 
  Database,
  ShieldCheck,
  Eye
} from 'lucide-react';

interface IpfsItem {
  id?: string;
  cid: string;
  filename?: string;
  content?: string; // from telegram
  size?: number;
  mimetype?: string;
  timestamp: string;
  source: 'web_upload' | 'telegram';
  userId?: string;
  username?: string; // from telegram
}

export function IpfsManager() {
  const [items, setItems] = useState<IpfsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'web_upload' | 'telegram'>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'size'>('newest');
  const [copiedCid, setCopiedCid] = useState<string | null>(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      // Assuming the backend is running on localhost:3000
      const res = await fetch('http://localhost:3000/api/ipfs/history');
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch (error) {
      console.error('Failed to fetch IPFS history', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('http://localhost:3000/api/ipfs/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (res.ok) {
        await fetchHistory(); // Refresh list
      } else {
        console.error('Upload failed');
      }
    } catch (error) {
      console.error('Upload error', error);
    } finally {
      setUploading(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCid(id);
    setTimeout(() => setCopiedCid(null), 2000);
  };

  const formatSize = (bytes?: number) => {
    if (!bytes) return '-';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const filteredItems = items
    .filter(item => {
      const matchesSearch = 
        (item.filename?.toLowerCase().includes(search.toLowerCase())) ||
        (item.content?.toLowerCase().includes(search.toLowerCase())) ||
        (item.cid.toLowerCase().includes(search.toLowerCase()));
      const matchesType = filterType === 'all' || item.source === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortOrder === 'newest') return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      if (sortOrder === 'oldest') return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
      if (sortOrder === 'size') return (b.size || 0) - (a.size || 0);
      return 0;
    });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <Card className="border-primary/20 bg-gradient-to-br from-background to-muted/50">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Database className="h-6 w-6 text-primary" />
                IPFS Content Manager
              </CardTitle>
              <CardDescription>
                Decentralized storage for your digital assets. Immutable, permanent, and verified.
              </CardDescription>
            </div>
            <div className="flex gap-2">
               <Button variant="outline" onClick={fetchHistory} disabled={loading}>
                 Refresh
               </Button>
               <div className="relative">
                 <input
                   type="file"
                   id="ipfs-upload"
                   className="hidden"
                   onChange={handleFileUpload}
                   disabled={uploading}
                 />
                 <Button asChild disabled={uploading}>
                   <label htmlFor="ipfs-upload" className="cursor-pointer flex items-center gap-2">
                     <Upload className="h-4 w-4" />
                     {uploading ? 'Uploading...' : 'Upload File'}
                   </label>
                 </Button>
               </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="bg-card">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Database className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Items</p>
                  <p className="text-2xl font-bold">{items.length}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="p-2 bg-green-500/10 rounded-full">
                  <ShieldCheck className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Verified</p>
                  <p className="text-2xl font-bold">{items.length}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name, CID, or content..." 
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select 
              className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
            >
              <option value="all">All Sources</option>
              <option value="web_upload">Web Uploads</option>
              <option value="telegram">Telegram</option>
            </select>
            <select 
              className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as any)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="size">Size (Largest)</option>
            </select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Content / Name</TableHead>
                  <TableHead>CID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">Loading IPFS content...</TableCell>
                  </TableRow>
                ) : filteredItems.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">No content found.</TableCell>
                  </TableRow>
                ) : (
                  filteredItems.map((item) => (
                    <TableRow key={item.id || item.cid + item.timestamp}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                           <File className="h-4 w-4 text-muted-foreground" />
                           <span className="truncate max-w-[200px]" title={item.filename || item.content}>
                             {item.filename || item.content?.substring(0, 30) || 'Untitled'}
                           </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <code className="bg-muted px-2 py-1 rounded text-xs font-mono truncate max-w-[100px]" title={item.cid}>
                            {item.cid.substring(0, 8)}...{item.cid.substring(item.cid.length - 8)}
                          </code>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6" 
                            onClick={() => copyToClipboard(item.cid, item.id || item.cid)}
                          >
                            {copiedCid === (item.id || item.cid) ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="capitalize text-xs bg-secondary/50 px-2 py-1 rounded-full">
                          {item.source === 'web_upload' ? 'Upload' : 'Telegram'}
                        </span>
                      </TableCell>
                      <TableCell>{formatSize(item.size)}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {new Date(item.timestamp).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" asChild title="View on IPFS Gateway">
                            <a href={`https://ipfs.io/ipfs/${item.cid}`} target="_blank" rel="noopener noreferrer">
                              <Eye className="h-4 w-4" />
                            </a>
                          </Button>
                          <Button variant="ghost" size="icon" title="Share" onClick={() => copyToClipboard(`https://ipfs.io/ipfs/${item.cid}`, 'share')}>
                             <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
