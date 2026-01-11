import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Switch } from '@/components/ui/switch';
import { Clock, Calendar as CalendarIcon, Check, Settings2, Share2 } from 'lucide-react';

export function DistributionScheduler() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  const platforms = [
    { id: 'twitter', name: 'Twitter / X', time: '10:00 AM', active: true },
    { id: 'linkedin', name: 'LinkedIn', time: '09:00 AM', active: true },
    { id: 'instagram', name: 'Instagram', time: '12:00 PM', active: false },
    { id: 'youtube', name: 'YouTube Shorts', time: '03:00 PM', active: true },
    { id: 'tiktok', name: 'TikTok', time: '06:00 PM', active: false },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Smart Distribution Schedule</CardTitle>
          <CardDescription>Automated posting times optimized for maximum engagement.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            {platforms.map(platform => (
              <div key={platform.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <Switch checked={platform.active} />
                  <div>
                    <h4 className="font-semibold">{platform.name}</h4>
                    <p className="text-sm text-muted-foreground">Optimal time: {platform.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Auto-Schedule
                  </Badge>
                  <Button variant="ghost" size="icon">
                    <Settings2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-muted p-4 rounded-lg flex items-start gap-3">
             <Share2 className="h-5 w-5 text-primary mt-1" />
             <div>
               <h4 className="font-semibold">Cross-Platform Optimization</h4>
               <p className="text-sm text-muted-foreground">
                 The system automatically reformats media (aspect ratio, duration) for each platform before posting.
               </p>
             </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Calendar View</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Queue Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Pending Approval</span>
              <Badge variant="secondary">12</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Scheduled Today</span>
              <Badge>8</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Posted Successfully</span>
              <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                <Check className="h-3 w-3 mr-1" /> 145
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
