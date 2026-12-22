import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { JLPTLevel, UserLastActivity, SRSItem } from '@/types';
import {
  fetchProgressFromBackend,
  logStudyToBackend,
  syncProgressToBackend,
} from '@/shared/lib/backend-client';

let activeSyncUserId = 'default-learner';

export interface StudyLogEntry {
  id: string;
  activityType: string;
  itemId?: string | null;
  xpEarned: number;
  isCorrect?: boolean | null;
  createdAt: string;
}

interface AppState {
  // Navigation & Session Persistence
  activeTab: 'dashboard' | 'kana' | 'kanji' | 'kanjilab' | 'kanjipositions' | 'vocab' | 'grammar' | 'verbs' | 'particles' | 'conjugations' | 'conversations' | 'reading' | 'srs' | 'wordforge' | 'books' | 'aitrainer';
  lastActivity: UserLastActivity | null;
  selectedLevel: 'ALL' | JLPTLevel;
  
  // User Preferences
  encyclopediaMode: boolean;
  setEncyclopediaMode: (enabled: boolean) => void;
  toggleEncyclopediaMode: () => void;
  guidedPace: 'light' | 'steady';
  setGuidedPace: (pace: 'light' | 'steady') => void;
  guidedCompletedIds: string[];
  bookViewMode: 'cover' | 'toc' | 'book' | 'appendix';
  bookLeafIndex: number;
  hasVisitedBook: boolean;
  placementCompleted: boolean;
  setBookPosition: (viewMode: 'cover' | 'toc' | 'book' | 'appendix', leafIndex?: number) => void;
  setPlacementCompleted: (done: boolean) => void;
  completeGuidedSession: (
    sessionId: string,
    items: Array<{ id: string; target: string; meaning: string; romaji: string; type?: 'kana' | 'vocab' }>
  ) => void;
  showRomaji: boolean; // default false to build real kana/kanji reading skill
  furiganaMode: 'always' | 'hover';
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  toggleSound: () => void;
  
  // Study Metrics & Streak
  streakCount: number;
  lastStudyDate: string | null;
  totalXP: number;
  completedReviews: number;

  // Bookmarks
  bookmarkedKanji: string[];
  bookmarkedVocab: string[];

  // SRS Engine State
  srsDeck: Record<string, SRSItem>;

  // Theme & Modals
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  showChecklistModal: boolean;
  setShowChecklistModal: (show: boolean) => void;
  selectedKanjiForModal: string | null;
  setSelectedKanjiForModal: (kanji: string | null) => void;

  // Actions
  activeUserId: string;
  recentLogs: StudyLogEntry[];
  hydrateUserProgress: (userId: string) => Promise<void>;
  setActiveTab: (tab: 'dashboard' | 'kana' | 'kanji' | 'kanjilab' | 'kanjipositions' | 'vocab' | 'grammar' | 'verbs' | 'particles' | 'conjugations' | 'conversations' | 'reading' | 'srs' | 'wordforge' | 'books' | 'aitrainer') => void;
  recordActivity: (activity: Omit<UserLastActivity, 'timestamp'>) => void;
  setSelectedLevel: (level: 'ALL' | JLPTLevel) => void;
  toggleRomaji: () => void;
  toggleFuriganaMode: () => void;
  toggleBookmarkKanji: (id: string) => void;
  toggleBookmarkVocab: (id: string) => void;
  recordReview: (id: string, type: 'kanji' | 'vocab' | 'kana', target: string, meaning: string, romaji: string, grade: 1 | 2 | 3 | 4) => void;
  incrementStreak: () => void;
  resetSessionState: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      activeUserId: 'default-learner',
      recentLogs: [],
      hydrateUserProgress: async (userId: string) => {
        if (!userId) return;
        activeSyncUserId = userId;
        set({ activeUserId: userId });
        const data = await fetchProgressFromBackend(userId);
        if (!data || !data.progress) return;
        const p = data.progress as Record<string, unknown>;
        const srsItems = Array.isArray(data.srsItems) ? data.srsItems : [];
        const deck: Record<string, SRSItem> = {};
        for (const item of srsItems) {
          deck[item.itemId] = {
            id: item.itemId,
            type: item.itemType || 'vocab',
            target: item.target,
            meaning: item.meaning,
            romaji: item.romaji || '',
            interval: item.interval ?? 0,
            repetition: item.repetitions ?? 0,
            easeFactor: item.easeFactor ?? 2.5,
            nextReviewDate: item.nextReviewAt
              ? new Date(item.nextReviewAt).getTime()
              : Date.now(),
          };
        }
        const bookmarks = Array.isArray(data.bookmarks) ? data.bookmarks : [];
        const recentLogs = Array.isArray(data.recentLogs)
          ? (data.recentLogs as StudyLogEntry[])
          : [];
        set({
          selectedLevel: (p.selectedLevel as 'ALL' | JLPTLevel) || 'N5',
          streakCount: typeof p.streakCount === 'number' ? p.streakCount : 0,
          lastStudyDate: (p.lastStudyDate as string | null) ?? null,
          totalXP: typeof p.totalXP === 'number' ? p.totalXP : 0,
          completedReviews:
            typeof p.completedReviews === 'number' ? p.completedReviews : 0,
          guidedCompletedIds: Array.isArray(p.guidedCompletedIds)
            ? (p.guidedCompletedIds as string[])
            : [],
          placementCompleted: Boolean(p.placementCompleted),
          bookLeafIndex:
            typeof p.bookLeafIndex === 'number' ? p.bookLeafIndex : 0,
          hasVisitedBook: Boolean(p.hasVisitedBook),
          srsDeck: deck,
          recentLogs,
          bookmarkedKanji: bookmarks
            .filter((b: { itemType?: string }) => b.itemType === 'kanji')
            .map((b: { itemId: string }) => b.itemId),
          bookmarkedVocab: bookmarks
            .filter((b: { itemType?: string }) => b.itemType === 'vocab')
            .map((b: { itemId: string }) => b.itemId),
        });
      },
      activeTab: 'dashboard',
      lastActivity: {
        tab: 'dashboard',
        itemTitle: 'Welcome to J learning',
        timestamp: 1729700000000,
      },
      selectedLevel: 'N5',
      encyclopediaMode: false,
      setEncyclopediaMode: (enabled: boolean) => set({ encyclopediaMode: enabled }),
      toggleEncyclopediaMode: () => set((state) => ({ encyclopediaMode: !state.encyclopediaMode })),
      guidedPace: 'light',
      setGuidedPace: (pace: 'light' | 'steady') => set({ guidedPace: pace }),
      guidedCompletedIds: [],
      bookViewMode: 'cover',
      bookLeafIndex: 0,
      hasVisitedBook: false,
      placementCompleted: false,
      setBookPosition: (viewMode, leafIndex) =>
        set((state) => ({
          bookViewMode: viewMode,
          bookLeafIndex: typeof leafIndex === 'number' ? Math.max(0, leafIndex) : state.bookLeafIndex,
          hasVisitedBook: state.hasVisitedBook || viewMode === 'book',
        })),
      setPlacementCompleted: (done: boolean) => set({ placementCompleted: done }),
      completeGuidedSession: (sessionId, items) => {
        set((state) => {
          const nextCompleted = state.guidedCompletedIds.includes(sessionId)
            ? state.guidedCompletedIds
            : [...state.guidedCompletedIds, sessionId];
          const nextDeck = { ...(state.srsDeck || {}) };
          const now = Date.now();
          for (const item of items) {
            if (!nextDeck[item.id]) {
              nextDeck[item.id] = {
                id: item.id,
                type: item.type || 'vocab',
                target: item.target,
                meaning: item.meaning,
                romaji: item.romaji,
                interval: 1,
                repetition: 0,
                easeFactor: 2.5,
                nextReviewDate: now + 24 * 60 * 60 * 1000,
              };
            }
          }
          return {
            guidedCompletedIds: nextCompleted,
            srsDeck: nextDeck,
            totalXP: state.totalXP + 15,
          };
        });
      },
      showRomaji: false,
      furiganaMode: 'always',
      soundEnabled: true,
      theme: 'light',
      showChecklistModal: false,
      setShowChecklistModal: (show: boolean) => set({ showChecklistModal: show }),
      selectedKanjiForModal: null,
      setSelectedKanjiForModal: (kanji: string | null) => set({ selectedKanjiForModal: kanji }),
      streakCount: 0,
      lastStudyDate: null,
      totalXP: 0,
      completedReviews: 0,

      bookmarkedKanji: [],
      bookmarkedVocab: [],

      srsDeck: {},

      setActiveTab: (tab) => {
        set((state) => {
          const updatedActivity: UserLastActivity = {
            tab,
            itemTitle: `${tab.toUpperCase()} Section`,
            level: state.selectedLevel !== 'ALL' ? state.selectedLevel : undefined,
            timestamp: Date.now(),
          };
          return { activeTab: tab, lastActivity: updatedActivity };
        });
      },

      recordActivity: (activity) => {
        set({
          lastActivity: {
            ...activity,
            timestamp: Date.now(),
          },
        });
      },

      setSelectedLevel: (level) => set({ selectedLevel: level }),

      toggleRomaji: () => set((state) => ({ showRomaji: !state.showRomaji })),

      toggleSound: () =>
        set((state) => {
          const next = !state.soundEnabled;
          if (typeof window !== 'undefined') {
            try {
              localStorage.setItem('nihongo_audio_muted', next ? 'false' : 'true');
            } catch {}
          }
          return { soundEnabled: next };
        }),

      setSoundEnabled: (enabled: boolean) => {
        if (typeof window !== 'undefined') {
          try {
            localStorage.setItem('nihongo_audio_muted', enabled ? 'false' : 'true');
          } catch {}
        }
        set({ soundEnabled: enabled });
      },

      setTheme: (theme) => {
        if (typeof document !== 'undefined') {
          if (theme === 'dark') {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
        }
        set({ theme });
      },

      toggleTheme: () =>
        set((state) => {
          const newTheme = state.theme === 'dark' ? 'light' : 'dark';
          if (typeof document !== 'undefined') {
            if (newTheme === 'dark') {
              document.documentElement.classList.add('dark');
            } else {
              document.documentElement.classList.remove('dark');
            }
          }
          return { theme: newTheme };
        }),

      toggleFuriganaMode: () =>
        set((state) => ({
          furiganaMode: state.furiganaMode === 'always' ? 'hover' : 'always',
        })),

      toggleBookmarkKanji: (id) =>
        set((state) => {
          const list = state.bookmarkedKanji || [];
          return {
            bookmarkedKanji: list.includes(id)
              ? list.filter((k) => k !== id)
              : [...list, id],
          };
        }),

      toggleBookmarkVocab: (id) =>
        set((state) => {
          const list = state.bookmarkedVocab || [];
          return {
            bookmarkedVocab: list.includes(id)
              ? list.filter((v) => v !== id)
              : [...list, id],
          };
        }),

      recordReview: (id, type, target, meaning, romaji, grade) => {
        set((state) => {
          const deck = state.srsDeck || {};
          const current = deck[id] || {
            id,
            type,
            target,
            meaning,
            romaji,
            interval: 0,
            repetition: 0,
            easeFactor: 2.5,
            nextReviewDate: Date.now(),
          };

          // SuperMemo-2 (SM-2) algorithm calculation
          let { interval, repetition, easeFactor } = current;

          if (grade >= 3) {
            // Passed
            if (repetition === 0) {
              interval = 1;
            } else if (repetition === 1) {
              interval = 4;
            } else {
              interval = Math.round(interval * easeFactor);
            }
            repetition += 1;
          } else {
            // Failed (Again or Hard)
            repetition = 0;
            interval = 1;
          }

          // Ease Factor adjustment
          easeFactor = Math.max(
            1.3,
            easeFactor + (0.1 - (4 - grade) * (0.08 + (4 - grade) * 0.02))
          );

          const nextReviewDate = Date.now() + interval * 24 * 60 * 60 * 1000;

          const xpEarned = grade >= 3 ? 15 : 5;
          void logStudyToBackend(activeSyncUserId, {
            activityType: `srs_${type}`,
            itemId: id,
            xpEarned,
            isCorrect: grade >= 3,
          });

          return {
            srsDeck: {
              ...(state.srsDeck || {}),
              [id]: {
                id,
                type,
                target,
                meaning,
                romaji,
                interval,
                repetition,
                easeFactor,
                nextReviewDate,
              },
            },
            completedReviews: state.completedReviews + 1,
            totalXP: state.totalXP + xpEarned,
          };
        });
      },

      incrementStreak: () => {
        const today = new Date().toISOString().split('T')[0];
        set((state) => {
          if (state.lastStudyDate === today) return state;
          const nextStreak = state.streakCount + 1;
          void syncProgressToBackend(activeSyncUserId, {
            streakCount: nextStreak,
            lastStudyDate: today,
          });
          return {
            streakCount: nextStreak,
            lastStudyDate: today,
          };
        });
      },

      resetSessionState: () => {
        set({
          activeTab: 'dashboard',
          lastActivity: null,
        });
      },
    }),
    {
      name: 'nihongo-master-storage',
      version: 3,
      migrate: (persistedState: unknown, version: number) => {
        const state = (persistedState || {}) as Partial<AppState>;
        let next = { ...state };
        if (version < 2) {
          const isSeededFake =
            state.totalXP === 450 && state.completedReviews === 28 && state.streakCount === 3;
          next = {
            ...next,
            showRomaji: false,
            ...(isSeededFake
              ? {
                  streakCount: 0,
                  lastStudyDate: null,
                  totalXP: 0,
                  completedReviews: 0,
                  bookmarkedKanji: [],
                  bookmarkedVocab: [],
                  srsDeck: {},
                }
              : {}),
          };
        }
        if (version < 3) {
          next = {
            ...next,
            bookViewMode: next.bookViewMode ?? 'cover',
            bookLeafIndex: typeof next.bookLeafIndex === 'number' ? next.bookLeafIndex : 0,
            hasVisitedBook: next.hasVisitedBook ?? ((next.bookLeafIndex ?? 0) > 0),
            placementCompleted: next.placementCompleted ?? false,
          };
        }
        return next;
      },
    }
  )
);
