'use client';

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Users, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';
import { ChartData } from '@/types';

interface GrowthChartProps {
  data: ChartData[];
}

export default function GrowthChart({ data }: GrowthChartProps) {
  const totalSignups = data.reduce((sum, item) => sum + item.signups, 0);
  const avgActiveUsers = Math.round(data.reduce((sum, item) => sum + item.activeUsers, 0) / data.length);
  const trend = data.length > 1 ? 
    ((data[data.length - 1].signups - data[0].signups) / data[0].signups * 100).toFixed(1) : '0';

  const CustomTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ color: string; value: number; dataKey: string; name?: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-sm mb-2">{label}</p>
          {payload.map((entry: { color: string; value: number; dataKey: string; name?: string }, index: number) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-muted-foreground">{entry.name || entry.dataKey}:</span>
              <span className="font-medium">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card className="relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5 pointer-events-none" />
        
        <CardHeader className="relative">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                User Growth Trend
              </CardTitle>
              <CardDescription>
                Daily user registration and activity over the last 30 days
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="gap-1">
                <UserPlus className="h-3 w-3" />
                {totalSignups} total signups
              </Badge>
              <Badge variant="outline" className="gap-1">
                <Users className="h-3 w-3" />
                {avgActiveUsers} avg active
              </Badge>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0 relative">
          {/* Trend Indicator */}
          <div className="mb-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Growth trend:</span>
              <span className={`font-medium flex items-center gap-1 ${
                parseFloat(trend) >= 0 ? 'text-emerald-600' : 'text-red-600'
              }`}>
                <TrendingUp className={`h-3 w-3 ${parseFloat(trend) < 0 ? 'rotate-180' : ''}`} />
                {trend}%
              </span>
            </div>
          </div>

          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="signupsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.05}/>
                  </linearGradient>
                  <linearGradient id="activeUsersGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
                
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  className="opacity-20"
                  stroke="hsl(var(--muted-foreground))"
                />
                
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                  tickLine={{ stroke: 'hsl(var(--border))' }}
                  axisLine={{ stroke: 'hsl(var(--border))' }}
                />
                
                <YAxis 
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                  tickLine={{ stroke: 'hsl(var(--border))' }}
                  axisLine={{ stroke: 'hsl(var(--border))' }}
                />
                
                <Tooltip content={<CustomTooltip />} />
                
                <Legend 
                  wrapperStyle={{
                    paddingTop: '20px',
                    fontSize: '14px',
                  }}
                />
                
                <Area
                  type="monotone"
                  dataKey="activeUsers"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={3}
                  fill="url(#activeUsersGradient)"
                  dot={{ fill: 'hsl(var(--chart-2))', strokeWidth: 2, r: 4 }}
                  activeDot={{ 
                    r: 6, 
                    stroke: 'hsl(var(--chart-2))', 
                    strokeWidth: 2,
                    fill: 'hsl(var(--background))'
                  }}
                  name="Active Users"
                />
                
                <Area
                  type="monotone"
                  dataKey="signups"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  fill="url(#signupsGradient)"
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                  activeDot={{ 
                    r: 6, 
                    stroke: 'hsl(var(--primary))', 
                    strokeWidth: 2,
                    fill: 'hsl(var(--background))'
                  }}
                  name="Daily Signups"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
