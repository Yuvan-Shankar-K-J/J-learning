'use client';

import dynamic from 'next/dynamic';
import { Layers, LayoutTemplate, FlaskConical, BookOpen } from 'lucide-react';
import { StudioHubShell, StudioHubMode, TabLoader } from '@/shared/components/StudioHubShell';

const KanjiExplorer = dynamic(() => import('@/components/KanjiExplorer'), { loading: TabLoader, ssr: false });
const KanjiPositionsStudio = dynamic(() => import('@/components/KanjiPositionsStudio'), { loading: TabLoader, ssr: false });
const KanjiChemistryLab = dynamic(() => import('@/components/KanjiChemistryLab'), { loading: TabLoader, ssr: false });

export type KanjiSubTab = 'vault' | 'shapes' | 'parts' | 'radicals';

const MODES: StudioHubMode<KanjiSubTab>[] = [
  { id: 'vault', label: 'Kanji Vault', icon: Layers },
  { id: 'radicals', label: 'Radicals', icon: BookOpen },
  { id: 'shapes', label: 'Kanji Shapes', icon: LayoutTemplate },
  { id: 'parts', label: 'Kanji Parts', icon: FlaskConical },
];

export default function KanjiHub({ initialTab = 'vault' }: { initialTab?: KanjiSubTab }) {
  return (
    <StudioHubShell
      title="Kanji Studio"
      badge={<span translate="no" className="notranslate font-jp text-lg font-black text-[#111111] dark:text-white">漢</span>}
      initialTab={initialTab}
      modes={MODES}
      renderContent={(subTab) => (
        <>
          {subTab === 'vault' && <KanjiExplorer />}
          {subTab === 'radicals' && <KanjiChemistryLab initialMode="encyclopedia" standaloneEncyclopedia />}
          {subTab === 'shapes' && <KanjiPositionsStudio />}
          {subTab === 'parts' && <KanjiChemistryLab initialMode="workbench" />}
        </>
      )}
    />
  );
}
