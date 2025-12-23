import { QueryProvider } from '@/components/query-provider';
import '@/styles/global.css';
import React from 'react';

function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" style={{ height: '100%' }}>
      <head />
      <body style={{ height: '100%' }}>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}

export default RootLayout;
