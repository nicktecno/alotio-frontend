'use client';

import { Toaster } from 'react-hot-toast';
import TioSearchAssistant from '@/components/TioSearchAssistant';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Toaster position="top-right" />
      {children}
      <TioSearchAssistant />
    </>
  );
}
