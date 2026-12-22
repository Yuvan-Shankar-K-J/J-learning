'use client';

import dynamic from 'next/dynamic';
import { MessageCircle, BookMarked } from 'lucide-react';
import { StudioHubShell, StudioHubMode, TabLoader } from '@/shared/components/StudioHubShell';

const ConversationStudio = dynamic(() => import('@/components/ConversationStudio'), { loading: TabLoader, ssr: false });
const ReadingComprehension = dynamic(() => import('@/components/ReadingComprehension'), { loading: TabLoader, ssr: false });

export type TalkReadSubTab = 'conversations' | 'stories';

const MODES: StudioHubMode<TalkReadSubTab>[] = [
  { id: 'conversations', label: 'Conversations', icon: MessageCircle },
  { id: 'stories', label: 'Stories', icon: BookMarked },
];

export default function TalkReadHub({ initialTab = 'conversations' }: { initialTab?: TalkReadSubTab }) {
  return (
    <StudioHubShell
      title="Talk & Read"
      badge={<MessageCircle className="h-4.5 w-4.5 text-[#111111] dark:text-white" />}
      initialTab={initialTab}
      modes={MODES}
      renderContent={(subTab) => (
        <>
          {subTab === 'conversations' && <ConversationStudio />}
          {subTab === 'stories' && <ReadingComprehension />}
        </>
      )}
    />
  );
}
