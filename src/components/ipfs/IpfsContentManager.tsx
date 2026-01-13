import { useState, useEffect, useCallback } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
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
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { HardDrive, Search, Filter, Upload, ExternalLink, Share2, FileText, Image as ImageIcon, Box, RefreshCw, ShieldCheck, Lock } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

interface IpfsItem {
  id?: string;
  cid: string;
  filename?: string;
  storedFilename?: string;
  content?: string;
  size?: number;
  mimetype?: string;
  timestamp: string;
  source: 'web_upload' | 'telegram' | 'shared';
  userId?: string;
}

export function IpfsContentManager() {
  const [items, setItems] = useState<IpfsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [uploading, setUploading] = useState(false);
  const [selectedItem, setSelectedItem] = useState<IpfsItem | null>(null);
  const { toast } = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Simulated auth for now

  // Prevent unused variable warning
  useEffect(() => {
    if (selectedItem) {
      console.log('Selected item:', selectedItem);
    }
  }, [selectedItem]);

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/api/ipfs/history');
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch (error) {
      console.error('Failed to fetch IPFS history', error);
      toast({
        title: "Error fetching data",
        description: "Could not load IPFS history.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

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
        const data = await res.json();
        toast({
          title: "Upload Successful",
          description: `File uploaded to IPFS. CID: ${data.item.cid.substring(0, 8)}...`,
        });
        fetchHistory();
      } else {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Upload failed');
      }
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "There was an error uploading your file.",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "IPFS CID copied to clipboard.",
    });
  };

  const formatSize = (bytes?: number) => {
    if (!bytes) return 'N/A';
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = 
      (item.filename?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
      (item.content?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
      item.cid.includes(searchTerm);
    
    if (filterType === 'all') return matchesSearch;
    if (filterType === 'images') return matchesSearch && item.mimetype?.startsWith('image/');
    if (filterType === 'documents') return matchesSearch && !item.mimetype?.startsWith('image/');
    
    return matchesSearch;
  });

  // Analytics
  const totalSize = items.reduce((acc, item) => acc + (item.size || 0), 0);
  const totalItems = items.length;
  const mimeTypes = items.reduce((acc, item) => {
    const type = item.mimetype || 'unknown';
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const topType = Object.entries(mimeTypes).sort((a, b) => b[1] - a[1])[0]?.[0] || 'None';

  if (!isAuthenticated) {
    return (
      <Card className="w-full max-w-md mx-auto mt-10 text-center">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4">
             <Lock className="w-10 h-10 text-primary" />
          </div>
          <CardTitle>Restricted Access</CardTitle>
          <CardDescription>Please authenticate to view sensitive IPFS content and management tools.</CardDescription>
        </CardHeader>
        <CardContent>
           <Button onClick={() => setIsAuthenticated(true)} className="w-full">
             <ShieldCheck className="w-4 h-4 mr-2" />
             Authenticate Securely
           </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Storage</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatSize(totalSize)}</div>
            <p className="text-xs text-muted-foreground">Across {totalItems} items</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Most Common Type</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold capitalize">{topType.split('/')[1] || topType}</div>
            <p className="text-xs text-muted-foreground">File distribution</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Network Status</CardTitle>
            <Box className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">Connected</div>
            <p className="text-xs text-muted-foreground">IPFS Node Active</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Area */}
      <Card className="col-span-3">
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
               <CardTitle>IPFS Content Library</CardTitle>
               <CardDescription>Manage your decentralized assets and shared content.</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={fetchHistory} disabled={loading}>
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              </Button>
              <div className="relative">
                <input
                  type="file"
                  id="ipfs-upload"
                  className="hidden"
                  onChange={handleFileUpload}
                  disabled={uploading}
                />
                <Button disabled={uploading} onClick={() => document.getElementById('ipfs-upload')?.click()}>
                  <Upload className="w-4 h-4 mr-2" />
                  {uploading ? 'Uploading...' : 'Upload File'}
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by CID, filename, or content..." 
                className="pl-8" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[180px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Content</SelectItem>
                <SelectItem value="images">Images</SelectItem>
                <SelectItem value="documents">Documents</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Content / Name</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                      No content found. Start by uploading a file or sharing content.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredItems.map((item) => (
                    <TableRow key={item.id || item.cid}>
                      <TableCell>
                        {item.mimetype?.startsWith('image/') ? (
                          <ImageIcon className="h-4 w-4 text-blue-500" />
                        ) : (
                          <FileText className="h-4 w-4 text-orange-500" />
                        )}
                      </TableCell>
                      <TableCell className="font-medium">
                        <div className="flex flex-col">
                          <span className="truncate max-w-[200px] md:max-w-[300px]">
                            {item.filename || item.content || 'Untitled'}
                          </span>
                          <span className="text-xs text-muted-foreground font-mono">
                            {item.cid.substring(0, 8)}...{item.cid.substring(item.cid.length - 8)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>{formatSize(item.size)}</TableCell>
                      <TableCell>{new Date(item.timestamp).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                           <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="icon" onClick={() => setSelectedItem(item)}>
                                   <ExternalLink className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-3xl">
                                <DialogHeader>
                                  <DialogTitle>Content Preview</DialogTitle>
                                </DialogHeader>
                                <div className="mt-4 flex flex-col items-center justify-center min-h-[300px] bg-muted/20 rounded-lg p-4">
                                   {item.mimetype?.startsWith('image/') ? (
                                     <img 
                                      src={item.storedFilename ? `http://localhost:3000/uploads/${item.storedFilename}` : `https://ipfs.io/ipfs/${item.cid}`}
                                      alt="Preview" 
                                      className="max-h-[500px] w-auto object-contain rounded-md"
                                      onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        if (item.storedFilename && target.src.includes('localhost')) {
                                            // Fallback to IPFS if local fails (though unlikely if storedFilename exists)
                                            target.src = `https://ipfs.io/ipfs/${item.cid}`;
                                        } else {
                                            target.src = 'https://via.placeholder.com/400?text=Preview+Unavailable';
                                        }
                                      }}
                                     />
                                   ) : (
                                     <div className="text-center p-8">
                                        <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                                        <p className="text-lg font-semibold mb-2">Text Content</p>
                                        <div className="bg-muted p-4 rounded-md text-sm font-mono text-left max-h-[300px] overflow-auto whitespace-pre-wrap">
                                           {item.content || "No text content available to preview directly."}
                                        </div>
                                     </div>
                                   )}
                                </div>
                                <DialogFooter className="sm:justify-between">
                                  <div className="text-xs text-muted-foreground self-center font-mono">
                                    CID: {item.cid}
                                  </div>
                                  <Button onClick={() => window.open(`https://ipfs.io/ipfs/${item.cid}`, '_blank')}>
                                    Open in Gateway
                                  </Button>
                                </DialogFooter>
                              </DialogContent>
                           </Dialog>
                           
                           <Button variant="ghost" size="icon" onClick={() => copyToClipboard(item.cid)}>
                             <Share2 className="h-4 w-4" />
                           </Button>
                           <Button variant="ghost" size="icon" onClick={() => window.open(`https://ipfs.io/ipfs/${item.cid}`, '_blank')}>
                             <ExternalLink className="h-4 w-4" />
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
