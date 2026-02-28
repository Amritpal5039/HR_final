import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: { default: 'The Placement Hub', template: '%s | The Placement Hub' },
  description: 'Pakistan\'s trusted career placement, interview preparation, skill training, and payroll management service.',
  keywords: ['job placement Pakistan', 'career consultancy Lahore', 'HR services', 'recruitment agency Pakistan'],
  openGraph: {
    title: 'The Placement Hub', description: 'Your career partner in Pakistan',
    type: 'website', locale: 'en_PK',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="font-manrope antialiased">
        {children}
        <Toaster position="top-right" toastOptions={{
          duration: 4000,
          style: { fontFamily: 'Manrope, sans-serif', fontSize: '14px', borderRadius: '12px' },
          success: { iconTheme: { primary: '#2563eb', secondary: '#fff' } },
        }} />
      </body>
    </html>
  );
}
