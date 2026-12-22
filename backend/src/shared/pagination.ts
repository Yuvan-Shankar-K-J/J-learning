export function clampPagination(offset?: number, limit?: number, defaultLimit = 60, maxLimit = 500) {
  const safeOffset = Math.max(0, Number(offset ?? 0) || 0);
  const safeLimit = Math.min(maxLimit, Math.max(1, Number(limit ?? defaultLimit) || defaultLimit));
  return { offset: safeOffset, limit: safeLimit };
}

export function buildCategoryCounts(
  grouped: Array<{ categoryId?: string | null; _count: { _all: number } }>,
  fallbackCategory: string
): { categoryCounts: Record<string, number>; baseTotal: number } {
  const categoryCounts: Record<string, number> = {};
  let baseTotal = 0;
  for (const row of grouped) {
    const cid = row.categoryId || fallbackCategory;
    categoryCounts[cid] = (categoryCounts[cid] || 0) + row._count._all;
    baseTotal += row._count._all;
  }
  return { categoryCounts, baseTotal };
}
