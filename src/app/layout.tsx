import type { Metadata, Viewport } from "next";
import { Poppins } from 'next/font/google';
import { AuthProvider } from '@/contexts/auth-context';
import { Toaster } from '@/components/ui/sonner';
import "./globals.css";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Dashboard Pro - Professional Admin Dashboard",
  description: "A modern, full-stack dashboard application built with Next.js, ShadCN UI, and TypeScript",
  keywords: ["dashboard", "admin", "react", "nextjs", "typescript", "shadcn"],
  authors: [{ name: "Dashboard Pro Team" }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans antialiased">
        <AuthProvider>
          {children}
          <Toaster position="top-right" />
        </AuthProvider>
      </body>
    </html>
  );
}
