'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import {
  registerServiceWorker,
  syncOfflineCurriculumPack,
} from '@/shared/lib/offline-sync';

export default function OfflineSyncManager() {
  const { status } = useSession();

  useEffect(() => {
    void registerServiceWorker();
  }, []);

  useEffect(() => {
    if (status === 'authenticated') {
      void syncOfflineCurriculumPack(false);
    }
  }, [status]);

  return null;
}
