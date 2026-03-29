import type { Metadata } from 'next';
import './globals.css';
import Toast from '@/components/Toast';

export const metadata: Metadata = {
  title: 'Auth App - Task Management',
  description: 'Full-stack authentication application with task management',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toast />
      </body>
    </html>
  );
}
