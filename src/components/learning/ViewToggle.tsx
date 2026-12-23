"use client";

import { useCallback, useEffect, useState } from 'react';
import type { LearningLabels } from './labels';

export type LearningView = 'map' | 'list';

const STORAGE_KEY = 'learning-view';

/** Map/list choice, shared by the dashboard and the path pages. */
export function useLearningView(): [LearningView, (view: LearningView) => void] {
  const [view, setView] = useState<LearningView>('map');

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read the saved choice once after hydration
      if (localStorage.getItem(STORAGE_KEY) === 'list') setView('list');
    } catch { /* no storage: keep the map */ }
  }, []);

  const choose = useCallback((next: LearningView) => {
    setView(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch { /* the choice lasts until reload */ }
  }, []);

  return [view, choose];
}

export default function ViewToggle({ view, onChange, labels }: {
  view: LearningView;
  onChange: (view: LearningView) => void;
  labels: LearningLabels;
}) {
  return (
    <div role="group" aria-label={labels.viewLabel} className="inline-flex rounded-md border border-border-subtle p-0.5">
      {(['map', 'list'] as const).map(option => (
        <button
          key={option}
          type="button"
          aria-pressed={view === option}
          onClick={() => onChange(option)}
          className={`rounded px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-accent-400 ${
            view === option ? 'bg-muted text-neutral-200' : 'text-neutral-500 hover:text-neutral-300'
          }`}
        >
          {option === 'map' ? labels.viewMap : labels.viewList}
        </button>
      ))}
    </div>
  );
}
