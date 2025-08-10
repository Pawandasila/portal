# Dashboard Pro - Full-Stack Dashboard Application

A modern, professional dashboard application built with Next.js 15, TypeScript, ShadCN UI, and Framer Motion. Features beautiful UI/UX design, smooth animations, and a comprehensive component-based architecture.

## 🚀 Features

### 🎨 UI/UX Excellence
- **Modern Design**: Built with ShadCN UI components for consistency and beauty
- **Smooth Animations**: Framer Motion animations throughout the app
- **Responsive Design**: Mobile-first approach with perfect desktop experience
- **Dark/Light Mode**: Automatic theme switching support
- **Professional Typography**: Poppins font for enhanced readability

### 🔐 Authentication System
- **Secure Login/Signup**: Complete authentication flow
- **Role-Based Access Control**: Admin, Teacher, Student roles with different permissions
- **Protected Routes**: Middleware-based route protection with automatic redirection
- **Persistent Sessions**: Cookie and localStorage integration
- **Demo Credentials**: Pre-configured demo accounts for testing

#### Demo Accounts
| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| **Admin** | admin@dashboard.com | admin123 | Full system access including settings |
| **Teacher** | teacher@dashboard.com | teacher123 | Dashboard + Analytics + User Management |
| **Student** | student@dashboard.com | student123 | Dashboard access only |

### 📊 Dashboard Features
- **Analytics Dashboard**: Real-time stats and metrics
- **Interactive Charts**: Recharts integration with beautiful visualizations
- **Advanced Filtering**: Date ranges, role filters, and keyword search
- **Data Export**: Export capabilities for reports
- **Real-time Updates**: Live data refreshing

### 👤 User Management
- **Profile Management**: Complete user profile editing
- **Avatar Upload**: Profile picture management
- **Role Management**: Admin dashboard for user roles
- **Activity Tracking**: User activity logs and history

### 🎯 Technical Excellence
- **TypeScript**: Full type safety throughout the application
- **Component Architecture**: Modular, reusable components
- **Custom Hooks**: Reusable logic with custom React hooks
- **State Management**: Context API for global state
- **Error Handling**: Comprehensive error boundaries and validation
- **Performance Optimized**: Lazy loading and code splitting

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN UI
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod validation
- **Date Handling**: date-fns

### Development Tools
- **Linting**: ESLint
- **Package Manager**: npm
- **Development**: Hot reload with Turbopack

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication pages
│   │   ├── login/         # Login page
│   │   └── signup/        # Signup page
│   ├── dashboard/         # Main dashboard
│   │   ├── analytics/     # Analytics page (Admin/Teacher only)
│   │   ├── users/         # User management (Admin/Teacher only)
│   │   └── settings/      # System settings (Admin only)
│   ├── profile/           # User profile page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Landing page
│   └── globals.css       # Global styles
├── components/            # Reusable components
│   ├── ui/               # ShadCN UI components
│   ├── auth/             # Authentication components
│   ├── dashboard/        # Dashboard-specific components
│   ├── charts/           # Chart components
│   ├── layout/           # Layout components
│   └── profile/          # Profile components
├── contexts/             # React Context providers
│   └── auth-context.tsx  # Authentication context
├── hooks/                # Custom React hooks
├── types/                # TypeScript type definitions
├── utils/                # Utility functions
├── lib/                  # Library configurations
└── middleware.ts         # Route protection middleware
```

## 🛡️ Role-Based Access Control

### Page Access Permissions

| Page | Student | Teacher | Admin |
|------|---------|---------|-------|
| Dashboard | ✅ | ✅ | ✅ |
| Profile | ✅ | ✅ | ✅ |
| Analytics | ❌ | ✅ | ✅ |
| User Management | ❌ | ✅ | ✅ |
| System Settings | ❌ | ❌ | ✅ |

### Navigation Features
- **Dynamic Menu**: Navigation items filtered based on user role
- **Route Protection**: Middleware automatically redirects unauthorized users
- **Role Badges**: Visual indicators for user roles throughout the app

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dashboard-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Demo Account
Use these credentials to explore the dashboard:
- **Email**: demo@example.com
- **Password**: password123

## 📱 Key Pages

### Landing Page
Beautiful, animated landing page with feature showcase and demo credentials.

### Authentication
- Clean login/signup forms with validation
- Smooth transitions and error handling
- Role-based registration

### Dashboard
- Comprehensive analytics overview
- Interactive charts and graphs
- Advanced filtering system
- Real-time activity feed

### Profile Management
- Complete user profile editing
- Avatar upload functionality
- Tabbed interface for organization

## 🎨 Design System

### Colors
The application uses ShadCN's color system with custom CSS variables for consistent theming.

### Typography
- **Primary Font**: Poppins (Google Fonts)
- **Weight Range**: 300-700
- **Optimized Loading**: Font display swap for performance

### Components
All components follow consistent design patterns with proper spacing, animations, and accessibility.

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🚀 Deployment

The application is ready for deployment on platforms like Vercel, Netlify, AWS Amplify, or Docker containers.

### Build Command
```bash
npm run build
```

---

**Built with ❤️ using Next.js, TypeScript, and modern web technologies.**
