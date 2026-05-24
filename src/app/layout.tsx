import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/app-context';
import { Toaster as ShadcnToaster } from '@/components/ui/toaster';
import { Toaster as HotToaster } from 'react-hot-toast';
import { FirebaseClientProvider } from '@/firebase';
import { VoiceCommander } from '@/components/voice/VoiceCommander';

export const metadata: Metadata = {
  title: 'EduOrbit AI - Next-Gen Exam Preparation Platform',
  description: 'AI-powered adaptive learning and exam engine for academic, admission, and skill development.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Alegreya:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased transition-colors duration-300" suppressHydrationWarning>
        <FirebaseClientProvider>
          <AppProvider>
            {children}
            <VoiceCommander />
            <ShadcnToaster />
            <HotToaster position="top-center" reverseOrder={false} />
          </AppProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
