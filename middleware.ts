import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Define public routes that don't require authentication
const publicRoutes = [
  '/',
  '/auth/login',
  '/auth/signup',
];

// Define protected routes with their required roles
const protectedRoutes = {
  '/dashboard': ['admin', 'teacher', 'student'],
  '/dashboard/analytics': ['admin', 'teacher'],
  '/dashboard/users': ['admin'],
  '/dashboard/settings': ['admin'],
  '/profile': ['admin', 'teacher', 'student'],
  '/admin': ['admin'],
  '/teacher': ['admin', 'teacher'],
};

// Routes that require specific roles
const roleBasedRoutes = {
  '/admin': ['admin'],
  '/dashboard/users': ['admin'],
  '/dashboard/settings': ['admin'],
  '/teacher': ['admin', 'teacher'],
  '/dashboard/analytics': ['admin', 'teacher'],
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Get user data from cookie (in a real app, you'd verify a JWT token)
  const userCookie = request.cookies.get('dashboard_user')?.value;
  let user = null;
  
  if (userCookie) {
    try {
      user = JSON.parse(userCookie);
    } catch (error) {
      console.error('Failed to parse user cookie:', error);
    }
  }

  // Check if the route is public
  const isPublicRoute = publicRoutes.some(route => pathname === route);
  
  // If it's a public route and user is authenticated, redirect to dashboard
  if (isPublicRoute && user && pathname !== '/') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  // If it's the root route and user is authenticated, redirect to dashboard
  if (pathname === '/' && user) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  // If it's the root route and user is not authenticated, redirect to login
  if (pathname === '/' && !user) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }
  
  // If it's a public route, allow access
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Check if user is authenticated for protected routes
  if (!user) {
    // Store the intended URL to redirect after login
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Check role-based access for specific routes
  const requiredRoles = roleBasedRoutes[pathname as keyof typeof roleBasedRoutes];
  if (requiredRoles && !requiredRoles.includes(user.role)) {
    // User doesn't have required role, redirect to dashboard with error
    const dashboardUrl = new URL('/dashboard', request.url);
    dashboardUrl.searchParams.set('error', 'access_denied');
    return NextResponse.redirect(dashboardUrl);
  }

  // Check if the route is in protected routes
  const allowedRoles = protectedRoutes[pathname as keyof typeof protectedRoutes];
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // User doesn't have access to this route
    const dashboardUrl = new URL('/dashboard', request.url);
    dashboardUrl.searchParams.set('error', 'insufficient_permissions');
    return NextResponse.redirect(dashboardUrl);
  }

  // Set user data in response headers for client-side access
  const response = NextResponse.next();
  response.headers.set('x-user-role', user.role);
  response.headers.set('x-user-id', user.id);
  
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
};
