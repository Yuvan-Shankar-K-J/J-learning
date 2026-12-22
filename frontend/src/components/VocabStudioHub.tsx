'use client';

import dynamic from 'next/dynamic';
import { BookOpen, Zap, Repeat } from 'lucide-react';
import { StudioHubShell, StudioHubMode, TabLoader } from '@/shared/components/StudioHubShell';

const VocabHub = dynamic(() => import('@/components/VocabHub'), { loading: TabLoader, ssr: false });
const VerbMatrix = dynamic(() => import('@/components/VerbMatrix'), { loading: TabLoader, ssr: false });
const ConjugationMaster = dynamic(() => import('@/components/ConjugationMaster'), { loading: TabLoader, ssr: false });

export type VocabSubTab = 'words' | 'verbs' | 'conjugations';

const MODES: StudioHubMode<VocabSubTab>[] = [
  { id: 'words', label: 'Words', icon: BookOpen },
  { id: 'verbs', label: 'Verbs', icon: Zap },
  { id: 'conjugations', label: 'Conjugations', icon: Repeat },
];

export default function VocabStudioHub({ initialTab = 'words' }: { initialTab?: VocabSubTab }) {
  return (
    <StudioHubShell
      title="Vocabulary & Verbs"
      badge={<BookOpen className="h-4.5 w-4.5 text-[#111111] dark:text-white" />}
      initialTab={initialTab}
      modes={MODES}
      renderContent={(subTab) => (
        <>
          {subTab === 'words' && <VocabHub />}
          {subTab === 'verbs' && <VerbMatrix />}
          {subTab === 'conjugations' && <ConjugationMaster />}
        </>
      )}
    />
  );
}
