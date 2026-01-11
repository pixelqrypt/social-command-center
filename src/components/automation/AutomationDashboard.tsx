import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ContentSources } from './ContentSources';
import { AIGenerationConfig } from './AIGenerationConfig';
import { DistributionScheduler } from './DistributionScheduler';
import { MonetizationHub } from './MonetizationHub';
import { Bot, DollarSign, Share2, Radio } from 'lucide-react';

export function AutomationDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight">Automated Repurposing Engine</h2>
        <p className="text-muted-foreground">
          Configure autonomous content pipelines, AI generation, and revenue tracking.
        </p>
      </div>

      <Tabs defaultValue="sources" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-[800px] mb-8">
          <TabsTrigger value="sources" className="gap-2">
            <Radio className="h-4 w-4" />
            <span className="hidden sm:inline">Sources</span>
          </TabsTrigger>
          <TabsTrigger value="ai" className="gap-2">
            <Bot className="h-4 w-4" />
            <span className="hidden sm:inline">AI Engine</span>
          </TabsTrigger>
          <TabsTrigger value="distribution" className="gap-2">
            <Share2 className="h-4 w-4" />
            <span className="hidden sm:inline">Distribution</span>
          </TabsTrigger>
          <TabsTrigger value="monetization" className="gap-2">
            <DollarSign className="h-4 w-4" />
            <span className="hidden sm:inline">Monetization</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sources">
          <ContentSources />
        </TabsContent>

        <TabsContent value="ai">
          <AIGenerationConfig />
        </TabsContent>

        <TabsContent value="distribution">
          <DistributionScheduler />
        </TabsContent>

        <TabsContent value="monetization">
          <MonetizationHub />
        </TabsContent>
      </Tabs>
    </div>
  );
}
