'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Crown, UserCheck, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const data = [
  { 
    name: 'Students', 
    value: 65, 
    color: '#8b5cf6',
    icon: GraduationCap,
    description: 'Learning members'
  },
  { 
    name: 'Teachers', 
    value: 25, 
    color: '#06b6d4',
    icon: UserCheck,
    description: 'Education staff'
  },
  { 
    name: 'Admins', 
    value: 10, 
    color: '#f59e0b',
    icon: Crown,
    description: 'System administrators'
  },
];

export default function UserDistributionChart() {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderCustomizedLabel = (props: Record<string, any>) => {
    const { cx, cy, midAngle, innerRadius, outerRadius, percent } = props;
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    if (percent < 0.05) return null; // Don't show labels for very small segments

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize={14}
        fontWeight={700}
        style={{
          textShadow: '0 1px 2px rgba(0,0,0,0.5)',
          filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.3))'
        }}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Record<string, any>[] }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-background/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <data.icon className="h-4 w-4" style={{ color: data.color }} />
            <span className="font-medium">{data.name}</span>
          </div>
          <div className="text-sm text-muted-foreground mb-1">{data.description}</div>
          <div className="flex items-center gap-2">
            <span className="text-sm">Count:</span>
            <span className="font-medium">{data.value}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomLegend = (props: { payload?: Record<string, any>[] }) => {
    const { payload } = props;
    if (!payload) return null;
    
    return (
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {payload.map((entry: Record<string, any>, index: number) => {
          const data = entry.payload;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-center gap-2"
            >
              <div 
                className="w-3 h-3 rounded-full shadow-sm"
                style={{ backgroundColor: data.color }}
              />
              <span className="text-sm font-medium">{data.name}</span>
              <Badge variant="outline" className="text-xs">
                {data.value}%
              </Badge>
            </motion.div>
          );
        })}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <Card className="relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-amber-500/5 pointer-events-none" />
        
        <CardHeader className="relative">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                User Distribution
              </CardTitle>
              <CardDescription>
                Breakdown of users by role in the system
              </CardDescription>
            </div>
            <Badge variant="outline" className="gap-1">
              <Users className="h-3 w-3" />
              {total}% total
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0 relative">
          {/* Stats Summary */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {data.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 + 0.5 }}
                className="text-center p-3 rounded-lg bg-muted/20 border border-muted"
              >
                <item.icon 
                  className="h-5 w-5 mx-auto mb-1" 
                  style={{ color: item.color }}
                />
                <div className="text-lg font-bold" style={{ color: item.color }}>
                  {item.value}%
                </div>
                <div className="text-xs text-muted-foreground">{item.name}</div>
              </motion.div>
            ))}
          </div>

          <div className="h-81 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <defs>
                  {data.map((item, index) => (
                    <filter key={index} id={`shadow-${index}`} x="-50%" y="-50%" width="200%" height="200%">
                      <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.2"/>
                    </filter>
                  ))}
                </defs>
                
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomizedLabel}
                  outerRadius={100}
                  innerRadius={35}
                  fill="#8884d8"
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={1200}
                  stroke="hsl(var(--background))"
                  strokeWidth={3}
                >
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color}
                      filter={`url(#shadow-${index})`}
                      style={{
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                      }}
                    />
                  ))}
                </Pie>
                
                <Tooltip content={<CustomTooltip />} />
                <Legend content={<CustomLegend />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
