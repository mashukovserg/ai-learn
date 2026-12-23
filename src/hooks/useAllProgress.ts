"use client";

import { useCallback, useEffect, useState } from 'react';
import { ROOM_TASKS, ROOMS_METADATA } from '@/data/rooms';
import { useAuth } from '@/hooks/useAuth';
import type { RoomStatus } from '@/lib/continuePlan';

export interface RoomSnapshot {
  solved: number;
  total: number;
  status: RoomStatus;
}

export type SolvedCounts = Record<string, number>;

export function toSnapshot(roomId: string, counts: SolvedCounts): RoomSnapshot {
  const total = ROOM_TASKS[roomId]?.length ?? 0;
  const solved = Math.min(counts[roomId] ?? 0, total);
  const status = solved === 0 ? 'not-started' : solved >= total ? 'completed' : 'in-progress';
  return { solved, total, status };
}

function readLocalCounts(): SolvedCounts {
  const counts: SolvedCounts = {};
  for (const { id } of ROOMS_METADATA) {
    try {
      const ids: unknown = JSON.parse(localStorage.getItem(`progress:${id}`) ?? '[]');
      if (Array.isArray(ids)) counts[id] = new Set(ids).size;
    } catch { /* malformed entry or no storage: the room counts as not started */ }
  }
  return counts;
}

/**
 * Solved-task counts for every room. Same source order as `useProgress`: the
 * server when signed in, localStorage for guests or when the API is down.
 * The first render has no progress, so server and client markup match.
 */
export function useAllProgress(): (roomId: string) => RoomSnapshot {
  const { isAuthenticated } = useAuth();
  const [counts, setCounts] = useState<SolvedCounts>({});

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setCounts(readLocalCounts());
      if (!isAuthenticated) return;
      try {
        const res = await fetch('/api/progress', { credentials: 'include' });
        if (!res.ok) return;
        const rows: { room_id: string; completed_task_ids: number[] }[] = await res.json();
        if (!cancelled) {
          setCounts(Object.fromEntries(rows.map(r => [r.room_id, r.completed_task_ids.length])));
        }
      } catch { /* offline: local progress stays */ }
    };

    load();
    window.addEventListener('progress-updated', load);
    return () => {
      cancelled = true;
      window.removeEventListener('progress-updated', load);
    };
  }, [isAuthenticated]);

  return useCallback((roomId: string) => toSnapshot(roomId, counts), [counts]);
}
