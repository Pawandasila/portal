'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/auth/protected-route';
import DashboardLayout from '@/components/layout/dashboard-layout';
import StatsCards from '@/components/dashboard/stats-cards';
import DashboardFiltersClean from '@/components/dashboard/dashboard-filters-clean';
import GrowthChart from '@/components/charts/growth-chart';
import UserDistributionChart from '@/components/charts/user-distribution-chart';
import { DashboardStats, FilterOptions } from '@/types';
import { generateChartData } from '@/utils/helpers';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const [stats] = useState<DashboardStats>({
    totalTeachers: 1234,
    totalStudents: 5678,
    weeklySignups: 89,
    activeUsers: 4521,
    growthRate: 12.5,
  });

  const [filters, setFilters] = useState<FilterOptions>({
    dateRange: { from: null, to: null },
    roles: [],
    keyword: '',
  });

  const [chartData, setChartData] = useState(generateChartData(30));

  useEffect(() => {
    // In a real app, you would fetch filtered data here
    // For now, we'll just regenerate the chart data
    setChartData(generateChartData(30));
  }, [filters]);

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-8">
          {/* Header with Welcome Banner and Filters */}
          <div className="space-y-6">
            {/* Welcome Banner */}
            <div className="bg-white dark:bg-card rounded-xl border shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Welcome Back, Dashboard User</h1>
                  <p className="text-muted-foreground mt-1">
                    Here&apos;s what&apos;s happening with your system today.
                  </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                    System Active
                  </span>
                </div>
              </div>
              
              {/* Filters Section */}
              <DashboardFiltersClean filters={filters} onFiltersChange={setFilters} />
            </div>
          </div>

          {/* Stats Cards */}
          <StatsCards stats={stats} />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Charts Section - Left Side */}
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <GrowthChart data={chartData} />
                <UserDistributionChart />
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-card rounded-xl border p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Recent Activity</h3>
                  <span className="text-xs text-muted-foreground">Last 24 hours</span>
                </div>
                
                <div className="space-y-4">
                  {[
                    { user: 'John Doe', action: 'signed up', time: '2m ago', type: 'signup' },
                    { user: 'Jane Smith', action: 'completed course', time: '15m ago', type: 'completion' },
                    { user: 'Mike Johnson', action: 'logged in', time: '1h ago', type: 'login' },
                    { user: 'Sarah Wilson', action: 'updated profile', time: '2h ago', type: 'update' },
                  ].map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 + (index * 0.1) }}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'signup' ? 'bg-emerald-500' :
                        activity.type === 'completion' ? 'bg-blue-500' :
                        activity.type === 'login' ? 'bg-amber-500' :
                        'bg-purple-500'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{activity.user}</p>
                        <p className="text-xs text-muted-foreground">{activity.action}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-card rounded-xl border p-6"
              >
                <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Active Sessions</span>
                    <span className="text-sm font-medium">24</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Pending Tasks</span>
                    <span className="text-sm font-medium">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">System Health</span>
                    <span className="text-sm font-medium text-emerald-600">98%</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
