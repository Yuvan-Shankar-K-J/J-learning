'use client';

import { SessionProvider } from 'next-auth/react';
import React from 'react';
import OfflineSyncManager from '@/components/OfflineSyncManager';

export default function AuthSessionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider refetchOnWindowFocus={false} refetchWhenOffline={false}>
      <OfflineSyncManager />
      {children}
    </SessionProvider>
  );
}
