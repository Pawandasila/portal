'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Users, GraduationCap, UserPlus, Activity, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { DashboardStats } from '@/types';
import { formatNumber } from '@/utils/helpers';

interface StatsCardsProps {
  stats: DashboardStats;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: 'Students Enrolled',
      value: stats.totalStudents,
      subtitle: 'Active learners',
      icon: Users,
      change: '+23%',
      changeType: 'positive' as const,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20',
    },
    {
      title: 'Total Instructors',
      value: stats.totalTeachers,
      subtitle: 'Certified teachers',
      icon: GraduationCap,
      change: '+12%',
      changeType: 'positive' as const,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/20',
    },
    {
      title: 'New Signups',
      value: stats.weeklySignups,
      subtitle: 'This week',
      icon: UserPlus,
      change: '+5%',
      changeType: 'positive' as const,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-950/20',
    },
    {
      title: 'Active Sessions',
      value: stats.activeUsers,
      subtitle: 'Online now',
      icon: Activity,
      change: '98%',
      changeType: 'positive' as const,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-950/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.4, 
            delay: index * 0.1,
          }}
          whileHover={{ 
            y: -2,
            transition: { duration: 0.2 }
          }}
        >
          <Card className="relative overflow-hidden border-0 bg-white dark:bg-card shadow-sm hover:shadow-md transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    {card.title}
                  </p>
                  <div>
                    <p className="text-2xl font-bold text-foreground mb-1">
                      {formatNumber(card.value)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {card.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 pt-2">
                    <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                      card.changeType === 'positive' 
                        ? 'text-emerald-700 bg-emerald-100 dark:text-emerald-300 dark:bg-emerald-950/30'
                        : 'text-blue-700 bg-blue-100 dark:text-blue-300 dark:bg-blue-950/30'
                    }`}>
                      {card.changeType === 'positive' && <TrendingUp className="w-3 h-3" />}
                      <span>{card.change}</span>
                    </div>
                  </div>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} shadow-lg`}>
                  <card.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
