import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Sparkles, Share2 } from 'lucide-react';
import { AccountManager, Platform } from '@/components/social/AccountManager';
import { UnifiedComposer } from '@/components/social/UnifiedComposer';
import { Analytics } from '@/components/dashboard/Analytics';
import { PostInteractionCenter } from '@/components/dashboard/PostInteractionCenter';
import { AutomationDashboard } from '@/components/automation/AutomationDashboard';
import { IpfsContentManager } from '@/components/ipfs/IpfsContentManager';
import { TwitchGrowthDashboard } from '@/components/twitch/TwitchGrowthDashboard';

function App() {
  const [connectedPlatforms, setConnectedPlatforms] = useState<Record<Platform, boolean>>({
    twitter: true,
    facebook: false,
    linkedin: false,
    instagram: false
  });

  return (
    <div className="min-h-screen bg-background pb-20 font-sans text-foreground">
      <div className="container mx-auto py-8 space-y-8 px-4 md:px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight">Social Command Center</h1>
            <p className="text-muted-foreground mt-2 text-lg">Manage your digital presence and analyze performance.</p>
          </div>
          <div className="flex bg-muted p-1 rounded-lg">
             <div className="px-4 py-2 rounded-md text-sm font-medium bg-background shadow-sm text-foreground flex items-center">
                <Share2 className="w-4 h-4 mr-2" />
                Social Manager
             </div>
          </div>
        </div>

        {/* Producer Tools Section */}
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Tabs defaultValue="compose" className="w-full">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
               <h2 className="text-2xl font-bold tracking-tight self-start md:self-center">Producer Tools</h2>
               <TabsList className="grid h-auto w-full grid-cols-3 md:w-[760px] md:grid-cols-6">
                 <TabsTrigger value="compose">Compose</TabsTrigger>
                 <TabsTrigger value="automation">Automation</TabsTrigger>
                 <TabsTrigger value="twitch">Twitch Growth OS</TabsTrigger>
                 <TabsTrigger value="ipfs">IPFS Manager</TabsTrigger>
                 <TabsTrigger value="analytics">Analytics</TabsTrigger>
                 <TabsTrigger value="interact">Interact</TabsTrigger>
               </TabsList>
            </div>
            
            <TabsContent value="compose" className="space-y-6">
              {/* Connected Accounts Section */}
              <div className="space-y-4 mb-8">
                <h2 className="text-xl font-semibold tracking-tight">Connected Accounts</h2>
                <AccountManager onAccountsChange={setConnectedPlatforms} />
              </div>

              <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
                {/* AI Generator Info - Left Column */}
                <div className="lg:col-span-1 space-y-6">
                  <Card className="border-primary/20 shadow-lg bg-gradient-to-br from-background to-muted/50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-primary" />
                        AI Power Features
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm text-muted-foreground">
                      <p>
                        Boost your workflow with our integrated AI tools:
                      </p>
                      <ul className="list-disc pl-4 space-y-2">
                        <li><strong>Smart Compose:</strong> Generate engaging captions instantly.</li>
                        <li><strong>Image Gen:</strong> Create unique visuals with DALL-E 3.</li>
                        <li><strong>Auto-Tagging:</strong> Intelligent hashtag suggestions.</li>
                        <li><strong>Sentiment Analysis:</strong> Check tone before posting.</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                {/* Main Composer - Right Column */}
                <div className="lg:col-span-2">
                  <UnifiedComposer connectedPlatforms={connectedPlatforms} />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="automation" className="space-y-6">
              <AutomationDashboard />
            </TabsContent>

            <TabsContent value="twitch" className="space-y-6">
              <TwitchGrowthDashboard />
            </TabsContent>

            <TabsContent value="ipfs" className="space-y-6">
              <IpfsContentManager />
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <Analytics />
            </TabsContent>

            <TabsContent value="interact" className="space-y-6">
              <PostInteractionCenter />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

export default App
