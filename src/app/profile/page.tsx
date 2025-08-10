'use client';

import ProtectedRoute from '@/components/auth/protected-route';
import ProfilePage from '@/components/profile/profile-page';
import DashboardLayout from '@/components/layout/dashboard-layout';

export default function Profile() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <ProfilePage />
      </DashboardLayout>
    </ProtectedRoute>
  );
}
