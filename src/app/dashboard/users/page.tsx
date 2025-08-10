'use client';

import ProtectedRoute from '@/components/auth/protected-route';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/contexts/auth-context';
import { Users, Plus, Search, Filter, UserCheck, UserX, Crown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { getInitials } from '@/utils/helpers';

interface MockUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'teacher' | 'student';
  status: 'active' | 'inactive';
  createdAt: string;
  avatar?: string;
}

const mockUsers: MockUser[] = [
  {
    id: '1',
    name: 'Demo Admin',
    email: 'demo@example.com',
    role: 'admin',
    status: 'active',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Teacher Demo',
    email: 'teacher@example.com',
    role: 'teacher',
    status: 'active',
    createdAt: '2024-02-10',
  },
  {
    id: '3',
    name: 'Student Demo',
    email: 'student@example.com',
    role: 'student',
    status: 'active',
    createdAt: '2024-02-15',
  },
  {
    id: '4',
    name: 'John Smith',
    email: 'john.smith@example.com',
    role: 'teacher',
    status: 'active',
    createdAt: '2024-03-01',
  },
  {
    id: '5',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: 'student',
    status: 'inactive',
    createdAt: '2024-03-10',
  },
];

export default function UsersPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [users] = useState<MockUser[]>(mockUsers);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const setUsers = useState<MockUser[]>(mockUsers)[1];

  useEffect(() => {
    // Check if user has access to users page (admin and teacher)
    if (user && !['admin', 'teacher'].includes(user.role)) {
      toast.error('Access denied. Administrator or Teacher privileges required.');
      router.push('/dashboard');
      return;
    }
  }, [user, router]);

  if (!user || !['admin', 'teacher'].includes(user.role)) {
    return null;
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Crown className="h-4 w-4" />;
      case 'teacher':
        return <UserCheck className="h-4 w-4" />;
      case 'student':
        return <Users className="h-4 w-4" />;
      default:
        return <Users className="h-4 w-4" />;
    }
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'admin':
        return 'destructive';
      case 'teacher':
        return 'default';
      case 'student':
        return 'secondary';
      default:
        return 'secondary';
    }
  };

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
                <Users className="h-8 w-8 text-primary" />
                User Management
              </h1>
              <p className="text-muted-foreground mt-1">
                Manage system users and their permissions
              </p>
            </div>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add User
            </Button>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              {
                title: 'Total Users',
                value: users.length.toString(),
                icon: Users,
                description: 'All registered users',
              },
              {
                title: 'Active Users',
                value: users.filter(u => u.status === 'active').length.toString(),
                icon: UserCheck,
                description: 'Currently active',
              },
              {
                title: 'Inactive Users',
                value: users.filter(u => u.status === 'inactive').length.toString(),
                icon: UserX,
                description: 'Currently inactive',
              },
              {
                title: 'Administrators',
                value: users.filter(u => u.role === 'admin').length.toString(),
                icon: Crown,
                description: 'System administrators',
              },
            ].map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.title}
                    </CardTitle>
                    <stat.icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">
                      {stat.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Users Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Users</CardTitle>
                    <CardDescription>
                      Manage and monitor all system users
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((userData, index) => (
                      <motion.tr
                        key={userData.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.3 + (index * 0.05) }}
                        className="hover:bg-muted/50 transition-colors"
                      >
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={userData.avatar} alt={userData.name} />
                              <AvatarFallback className="text-xs">
                                {getInitials(userData.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{userData.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {userData.email}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={getRoleBadgeVariant(userData.role)} 
                            className="flex items-center gap-1 w-fit"
                          >
                            {getRoleIcon(userData.role)}
                            <span className="capitalize">{userData.role}</span>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={userData.status === 'active' ? 'default' : 'secondary'}
                            className="capitalize"
                          >
                            {userData.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(userData.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="outline" size="sm">
                              Edit
                            </Button>
                            <Button variant="outline" size="sm">
                              {userData.status === 'active' ? 'Suspend' : 'Activate'}
                            </Button>
                          </div>
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
