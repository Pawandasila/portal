export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'teacher' | 'student';
  avatar?: string;
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DashboardStats {
  totalTeachers: number;
  totalStudents: number;
  weeklySignups: number;
  activeUsers: number;
  growthRate: number;
}

export interface ChartData {
  name: string;
  value: number;
  signups: number;
  activeUsers: number;
  date?: string;
}

export interface FilterOptions {
  dateRange: {
    from: Date | null;
    to: Date | null;
    preset?: 'last7days' | 'last30days' | 'custom';
  };
  roles: ('admin' | 'teacher' | 'student')[];
  keyword: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface SignupData {
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'teacher' | 'student';
}

export interface LoginData {
  email: string;
  password: string;
}

export interface ProfileUpdateData {
  name: string;
  email: string;
  bio?: string;
  avatar?: string;
}
