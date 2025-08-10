'use client';

import ProtectedRoute from '@/components/auth/protected-route';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/auth-context';
import { Settings, Shield, Bell, Database, Mail, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function SettingsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    maintenanceMode: false,
    userRegistration: true,
    dataBackup: true,
    sslEnabled: true,
  });

  useEffect(() => {
    // Check if user has access to settings page (admin only)
    if (user && user.role !== 'admin') {
      toast.error('Access denied. Administrator privileges required.');
      router.push('/dashboard');
      return;
    }
  }, [user, router]);

  if (!user || user.role !== 'admin') {
    return null;
  }

  const handleSettingChange = (key: string, value: boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    toast.success(`${key.replace(/([A-Z])/g, ' $1').toLowerCase()} ${value ? 'enabled' : 'disabled'}`);
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6 max-w-4xl">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Settings className="h-8 w-8 text-primary" />
              System Settings
            </h1>
            <p className="text-muted-foreground mt-1">
              Configure system-wide settings and preferences
            </p>
          </motion.div>

          {/* General Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  General Settings
                </CardTitle>
                <CardDescription>
                  Basic system configuration and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="site-name">Site Name</Label>
                    <Input id="site-name" defaultValue="Dashboard Pro" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="site-url">Site URL</Label>
                    <Input id="site-url" defaultValue="https://dashboard-pro.com" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Site Description</Label>
                  <Input 
                    id="description" 
                    defaultValue="A modern, full-stack dashboard application" 
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="user-registration"
                    checked={settings.userRegistration}
                    onCheckedChange={(checked) => handleSettingChange('userRegistration', checked)}
                  />
                  <Label htmlFor="user-registration">Allow new user registration</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="maintenance-mode"
                    checked={settings.maintenanceMode}
                    onCheckedChange={(checked) => handleSettingChange('maintenanceMode', checked)}
                  />
                  <Label htmlFor="maintenance-mode">Maintenance mode</Label>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Security Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security Settings
                </CardTitle>
                <CardDescription>
                  Configure security and authentication settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="ssl-enabled"
                    checked={settings.sslEnabled}
                    onCheckedChange={(checked) => handleSettingChange('sslEnabled', checked)}
                  />
                  <Label htmlFor="ssl-enabled">Force SSL/HTTPS</Label>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Password Requirements</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Switch id="password-length" defaultChecked />
                      <Label htmlFor="password-length">Minimum 8 characters</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="password-uppercase" defaultChecked />
                      <Label htmlFor="password-uppercase">Require uppercase letters</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="password-special" />
                      <Label htmlFor="password-special">Require special characters</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notification Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Settings
                </CardTitle>
                <CardDescription>
                  Configure system notifications and alerts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="email-notifications"
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) => handleSettingChange('emailNotifications', checked)}
                  />
                  <Label htmlFor="email-notifications">Email notifications</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="push-notifications"
                    checked={settings.pushNotifications}
                    onCheckedChange={(checked) => handleSettingChange('pushNotifications', checked)}
                  />
                  <Label htmlFor="push-notifications">Push notifications</Label>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label htmlFor="notification-email">Admin notification email</Label>
                  <Input 
                    id="notification-email" 
                    type="email"
                    defaultValue="admin@dashboard-pro.com" 
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* System Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  System Management
                </CardTitle>
                <CardDescription>
                  System maintenance and data management
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="data-backup"
                    checked={settings.dataBackup}
                    onCheckedChange={(checked) => handleSettingChange('dataBackup', checked)}
                  />
                  <Label htmlFor="data-backup">Automatic data backup</Label>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="text-sm font-medium">System Actions</h4>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline">
                      <Database className="h-4 w-4 mr-2" />
                      Backup Database
                    </Button>
                    <Button variant="outline">
                      <Mail className="h-4 w-4 mr-2" />
                      Test Email
                    </Button>
                    <Button variant="destructive">
                      Clear Cache
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Save Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex justify-end"
          >
            <Button size="lg" onClick={() => toast.success('Settings saved successfully!')}>
              Save All Settings
            </Button>
          </motion.div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
