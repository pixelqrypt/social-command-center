import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, PieChart, Pie, Cell } from 'recharts';
import { Activity, Users, TrendingUp, Zap } from 'lucide-react';

const engagementData = [
  { time: '00:00', interactions: 120, botActions: 40 },
  { time: '04:00', interactions: 80, botActions: 30 },
  { time: '08:00', interactions: 250, botActions: 85 },
  { time: '12:00', interactions: 480, botActions: 120 },
  { time: '16:00', interactions: 600, botActions: 150 },
  { time: '20:00', interactions: 350, botActions: 90 },
  { time: '23:59', interactions: 180, botActions: 50 },
];

const demographicData = [
  { name: 'Gen Z', value: 45, color: '#8884d8' },
  { name: 'Millennials', value: 35, color: '#82ca9d' },
  { name: 'Gen X', value: 15, color: '#ffc658' },
  { name: 'Boomers', value: 5, color: '#ff8042' },
];

const engagementByGenre = [
  { genre: 'Discussion', engagement: 85, color: '#6A00FF' },
  { genre: 'Poll', engagement: 65, color: '#00B4FF' },
  { genre: 'Reaction', engagement: 90, color: '#FFD400' },
  { genre: 'Debate', engagement: 75, color: '#FF4444' },
  { genre: 'Knowledge', engagement: 55, color: '#00D084' },
];

const COLORS = ['hsl(265, 85%, 65%)', 'hsl(280, 85%, 60%)', 'hsl(250, 85%, 70%)', 'hsl(290, 85%, 55%)'];

export function Analytics() {
  const [dateRange, setDateRange] = useState('24h');

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <select 
          className="bg-background border border-border rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
        >
          <option value="24h">Last 24 Hours</option>
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
          <option value="90d">Last 3 Months</option>
        </select>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover-lift border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Interactions</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24,582</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card className="hover-lift border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,234</div>
            <p className="text-xs text-muted-foreground">+180 new today</p>
          </CardContent>
        </Card>
        <Card className="hover-lift border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Engagement Velocity</CardTitle>
            <Zap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+24.5/hr</div>
            <p className="text-xs text-muted-foreground">Accelerating trend 🚀</p>
          </CardContent>
        </Card>
        <Card className="hover-lift border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sentiment Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Positive (8.4)</div>
            <p className="text-xs text-muted-foreground">85% Positive Feedback</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-primary/20">
          <CardHeader>
            <CardTitle>Interaction Trends</CardTitle>
            <CardDescription>
              User engagement vs AI Bot activity over the last {dateRange === '24h' ? '24 hours' : dateRange}.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={engagementData}>
                <defs>
                  <linearGradient id="colorInteractions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6A00FF" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6A00FF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorBot" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00B4FF" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00B4FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted-foreground)/0.2)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Area type="monotone" dataKey="interactions" stroke="#6A00FF" fillOpacity={1} fill="url(#colorInteractions)" />
                <Area type="monotone" dataKey="botActions" stroke="#00B4FF" fillOpacity={1} fill="url(#colorBot)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-3 border-primary/20">
          <CardHeader>
            <CardTitle>Engagement by Genre</CardTitle>
            <CardDescription>Which content types spark the most conversation?</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={engagementByGenre} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--muted-foreground)/0.2)" />
                <XAxis type="number" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="genre" type="category" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} width={100} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                  cursor={{fill: 'transparent'}}
                />
                <Bar dataKey="engagement" radius={[0, 4, 4, 0]}>
                  {engagementByGenre.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Demographics</CardTitle>
            <CardDescription>
              Audience breakdown by generation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={demographicData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {demographicData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Performance Comparison</CardTitle>
            <CardDescription>Post performance by type.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[
                { name: 'Image', organic: 400, paid: 240 },
                { name: 'Video', organic: 300, paid: 139 },
                { name: 'Link', organic: 200, paid: 980 },
                { name: 'Text', organic: 278, paid: 390 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted-foreground)/0.2)" />
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Legend />
                <Bar dataKey="organic" fill="#6A00FF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="paid" fill="#00B4FF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            AI Optimization Insights
          </CardTitle>
          <CardDescription>
            Real-time recommendations to improve campaign performance.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3 p-3 bg-background/50 rounded-lg border">
            <TrendingUp className="h-5 w-5 text-green-500 mt-0.5" />
            <div>
              <p className="font-semibold text-sm">Engagement Spike Detected</p>
              <p className="text-xs text-muted-foreground">
                Futuristic City content is performing 40% better between 09:00 AM and 11:00 AM EST. Schedule your next post then.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-background/50 rounded-lg border">
            <Activity className="h-5 w-5 text-blue-500 mt-0.5" />
            <div>
              <p className="font-semibold text-sm">Hashtag Optimization</p>
              <p className="text-xs text-muted-foreground">
                #SmartUrbanism is trending. Replace #FutureTech in your next post to increase reach by ~15%.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
