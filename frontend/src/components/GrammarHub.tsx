'use client';

import dynamic from 'next/dynamic';
import { FileText, GitMerge, Puzzle } from 'lucide-react';
import { StudioHubShell, StudioHubMode, TabLoader } from '@/shared/components/StudioHubShell';

const GrammarAcademy = dynamic(() => import('@/components/GrammarAcademy'), { loading: TabLoader, ssr: false });
const ParticleMaster = dynamic(() => import('@/components/ParticleMaster'), { loading: TabLoader, ssr: false });
const WordForgeStudio = dynamic(() => import('@/components/WordForgeStudio'), { loading: TabLoader, ssr: false });

export type GrammarSubTab = 'rules' | 'particles' | 'builder';

const MODES: StudioHubMode<GrammarSubTab>[] = [
  { id: 'rules', label: 'Grammar Rules', icon: FileText },
  { id: 'particles', label: 'Particles', icon: GitMerge },
  { id: 'builder', label: 'Sentence Builder', icon: Puzzle },
];

export default function GrammarHub({ initialTab = 'rules' }: { initialTab?: GrammarSubTab }) {
  return (
    <StudioHubShell
      title="Grammar Studio"
      badge={<span translate="no" className="notranslate font-jp text-lg font-black text-[#111111] dark:text-white">文</span>}
      initialTab={initialTab}
      modes={MODES}
      renderContent={(subTab) => (
        <>
          {subTab === 'rules' && <GrammarAcademy />}
          {subTab === 'particles' && <ParticleMaster />}
          {subTab === 'builder' && <WordForgeStudio />}
        </>
      )}
    />
  );
}
