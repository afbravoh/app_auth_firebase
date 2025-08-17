'use client';

import { create } from 'zustand';
import { Stat, SortBy, SortOrder } from '@/modules/stats/types';

type StatsState = {
  page: number;
  pageSize: number;
  sortBy: SortBy;
  sortOrder: SortOrder;
  items: Stat[];
  total: number;
  loading: boolean;
  error: string | null;

  setPage: (p: number) => void;
  setPageSize: (ps: number) => void;
  setSort: (by: SortBy) => void;
  fetchPage: (signal?: AbortSignal) => Promise<void>;
};

export const useStatsStore = create<StatsState>((set, get) => ({
  page: 0,
  pageSize: 10,
  sortBy: 'fecha',
  sortOrder: 'desc',
  items: [],
  total: 0,
  loading: false,
  error: null,

  setPage: (p) => {
    set({ page: p });
  },

  setPageSize: (ps) => {
    set({ pageSize: ps, page: 0 });
  },

  setSort: (by) => {
    const { sortBy, sortOrder } = get();
    if (by === sortBy) {
      set({ sortOrder: sortOrder === 'asc' ? 'desc' : 'asc', page: 0 });
    } else {
      set({ sortBy: by, sortOrder: 'asc', page: 0 });
    }
  },

  fetchPage: async (signal) => {
    const { page, pageSize, sortBy, sortOrder } = get();

    const qs = new URLSearchParams({
      page: String(page),
      pageSize: String(pageSize),
      sortBy,
      sortOrder
    });

    set({ loading: true, error: null });
    try {
      const res = await fetch(`/api/stats?${qs.toString()}`, { signal });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      const json = await res.json();
      set({
        items: json.items ?? [],
        total: json.total ?? 0,
        loading: false,
        error: null
      });
    } catch (e: unknown) {
      if (e instanceof Error) {
        if (e?.name === 'AbortError') return;
        set({ loading: false, error: e?.message ?? 'Error fetching data' });
      }
    }
  }
}));
