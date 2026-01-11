import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, CheckCircle2, AlertCircle, ExternalLink, Twitter, Facebook, Linkedin, Instagram, LogOut } from 'lucide-react';
import { toast } from 'sonner';

export type Platform = 'twitter' | 'facebook' | 'linkedin' | 'instagram';

interface Account {
  platform: Platform;
  connected: boolean;
  username?: string;
  avatar?: string;
  lastSync?: string;
}

interface AccountManagerProps {
  onAccountsChange: (accounts: Record<Platform, boolean>) => void;
}

const PLATFORM_CONFIG: Record<Platform, { name: string; icon: React.ElementType; color: string }> = {
  twitter: { name: 'Twitter', icon: Twitter, color: 'text-sky-500' },
  facebook: { name: 'Facebook', icon: Facebook, color: 'text-blue-600' },
  linkedin: { name: 'LinkedIn', icon: Linkedin, color: 'text-blue-700' },
  instagram: { name: 'Instagram', icon: Instagram, color: 'text-pink-600' },
};

export function AccountManager({ onAccountsChange }: AccountManagerProps) {
  const [accounts, setAccounts] = useState<Record<Platform, Account>>({
    twitter: { platform: 'twitter', connected: true, username: '@tech_admin', lastSync: '2 mins ago' },
    facebook: { platform: 'facebook', connected: false },
    linkedin: { platform: 'linkedin', connected: false },
    instagram: { platform: 'instagram', connected: false },
  });

  const [connecting, setConnecting] = useState<Platform | null>(null);

  useEffect(() => {
    // Notify parent of initial state
    const connectedState = Object.entries(accounts).reduce((acc, [key, val]) => ({
      ...acc,
      [key]: val.connected
    }), {} as Record<Platform, boolean>);
    onAccountsChange(connectedState);
  }, [accounts, onAccountsChange]);

  const handleConnect = (platform: Platform) => {
    setConnecting(platform);
    
    // Simulate OAuth Flow
    setTimeout(() => {
      setAccounts(prev => {
        const newState = {
          ...prev,
          [platform]: {
            platform,
            connected: true,
            username: `@user_${platform}`,
            lastSync: 'Just now',
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${platform}`
          }
        };
        return newState;
      });
      setConnecting(null);
      toast.success(`Successfully connected to ${PLATFORM_CONFIG[platform].name}`);
    }, 2000);
  };

  const handleDisconnect = (platform: Platform) => {
    setAccounts(prev => ({
      ...prev,
      [platform]: { platform, connected: false }
    }));
    toast.info(`Disconnected from ${PLATFORM_CONFIG[platform].name}`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {(Object.keys(PLATFORM_CONFIG) as Platform[]).map((platform) => {
        const config = PLATFORM_CONFIG[platform];
        const account = accounts[platform];
        const Icon = config.icon;

        return (
          <Card key={platform} className={`border-2 transition-all ${account.connected ? 'border-primary/50 bg-primary/5' : 'border-muted hover:border-primary/20'}`}>
            <CardHeader className="pb-2 space-y-0">
              <div className="flex justify-between items-start">
                <div className={`p-2 rounded-full bg-background border shadow-sm ${config.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <Badge variant={account.connected ? "default" : "outline"} className={account.connected ? "bg-green-500 hover:bg-green-600" : ""}>
                  {account.connected ? 'Connected' : 'Disconnected'}
                </Badge>
              </div>
              <CardTitle className="mt-4 text-lg">{config.name}</CardTitle>
            </CardHeader>
            <CardContent>
              {account.connected ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-muted overflow-hidden border">
                      {account.avatar ? (
                        <img src={account.avatar} alt={account.username} className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center bg-primary/10 text-primary font-bold">
                          {config.name[0]}
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-none">{account.username}</p>
                      <p className="text-xs text-muted-foreground mt-1">Synced: {account.lastSync}</p>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={() => handleDisconnect(platform)}
                  >
                    <LogOut className="h-3 w-3 mr-2" /> Disconnect
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-muted-foreground">Connect your account to enable cross-posting and analytics.</p>
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleConnect(platform)}
                    disabled={!!connecting}
                  >
                    {connecting === platform ? (
                      <>
                        <Loader2 className="h-3 w-3 mr-2 animate-spin" /> Connecting...
                      </>
                    ) : (
                      <>
                        <ExternalLink className="h-3 w-3 mr-2" /> Connect
                      </>
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
