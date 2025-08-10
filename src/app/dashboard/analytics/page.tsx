'use client';

import ProtectedRoute from '@/components/auth/protected-route';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/auth-context';
import { BarChart3, TrendingUp, Users, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import GrowthChart from '@/components/charts/growth-chart';
import UserDistributionChart from '@/components/charts/user-distribution-chart';
import { generateChartData } from '@/utils/helpers';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function AnalyticsPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Check if user has access to analytics (admin or teacher)
    if (user && !['admin', 'teacher'].includes(user.role)) {
      toast.error('Access denied. Insufficient permissions.');
      router.push('/dashboard');
      return;
    }
  }, [user, router]);

  if (!user || !['admin', 'teacher'].includes(user.role)) {
    return null;
  }

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-between"
          >
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <BarChart3 className="h-8 w-8 text-primary" />
                Analytics
              </h1>
              <p className="text-muted-foreground mt-1">
                Advanced analytics and reporting dashboard
              </p>
            </div>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Activity className="h-3 w-3" />
              {user.role === 'admin' ? 'Full Access' : 'Limited Access'}
            </Badge>
          </motion.div>

          {/* Analytics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Total Revenue',
                value: '$24,500',
                change: '+15%',
                icon: TrendingUp,
                accessible: user.role === 'admin',
              },
              {
                title: 'Active Students',
                value: '1,234',
                change: '+8%',
                icon: Users,
                accessible: true,
              },
              {
                title: 'Course Completion',
                value: '89%',
                change: '+3%',
                icon: BarChart3,
                accessible: true,
              },
              {
                title: 'Engagement Rate',
                value: '94%',
                change: '+12%',
                icon: Activity,
                accessible: user.role === 'admin',
              },
            ].map((metric, index) => (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className={!metric.accessible ? 'opacity-50' : ''}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {metric.title}
                      {!metric.accessible && (
                        <Badge variant="outline" className="ml-2 text-xs">
                          Admin Only
                        </Badge>
                      )}
                    </CardTitle>
                    <metric.icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {metric.accessible ? metric.value : '***'}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {metric.accessible ? `${metric.change} from last month` : 'Restricted'}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GrowthChart data={generateChartData(30)} />
            <UserDistributionChart />
          </div>

          {/* Advanced Analytics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Advanced Reports</CardTitle>
                <CardDescription>
                  Detailed analytics and custom reporting tools
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      name: 'Revenue Analysis',
                      description: 'Detailed revenue breakdown and forecasting',
                      accessible: user.role === 'admin',
                    },
                    {
                      name: 'Student Performance',
                      description: 'Individual and group performance metrics',
                      accessible: true,
                    },
                    {
                      name: 'Course Analytics',
                      description: 'Course completion rates and engagement',
                      accessible: true,
                    },
                    {
                      name: 'Financial Reports',
                      description: 'Comprehensive financial analysis',
                      accessible: user.role === 'admin',
                    },
                  ].map((report, index) => (
                    <motion.div
                      key={report.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.4 + (index * 0.1) }}
                      className={`p-4 border rounded-lg ${
                        report.accessible 
                          ? 'hover:bg-muted/50 cursor-pointer' 
                          : 'opacity-50 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">{report.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {report.description}
                          </p>
                        </div>
                        {!report.accessible && (
                          <Badge variant="outline" className="text-xs">
                            Admin Only
                          </Badge>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
