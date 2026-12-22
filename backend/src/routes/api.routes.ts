export const API_ROUTES = {
  KANJI: {
    ROOT: '/api/kanji',
    BY_LITERAL: (literal: string) =>
      `/api/kanji/${encodeURIComponent(literal)}`,
  },
  VOCABULARY: {
    ROOT: '/api/vocabulary',
    BY_ID: (id: string) => `/api/vocabulary/${encodeURIComponent(id)}`,
  },
  KANA: {
    ROOT: '/api/kana',
    QUIZ: '/api/kana/quiz',
    BY_ID: (id: string) => `/api/kana/${encodeURIComponent(id)}`,
  },
  GRAMMAR: {
    ROOT: '/api/grammar',
    BY_ID: (id: string) => `/api/grammar/${encodeURIComponent(id)}`,
  },
  HEALTH: '/api/health',
} as const;
