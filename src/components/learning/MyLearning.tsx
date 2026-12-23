"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getPathStages, ROOMS_METADATA } from '@/data/rooms';
import { useAllProgress } from '@/hooks/useAllProgress';
import { getLastRoomId } from '@/hooks/useProgress';
import { planContinue } from '@/lib/continuePlan';
import type { Lang } from '@/types/lang';
import type { LearningLabels } from './labels';
import { RoomList, RoomMap } from './StageRooms';
import ViewToggle, { useLearningView } from './ViewToggle';

type Tab = 'current' | 'started';

export default function MyLearning({ lang, labels }: { lang: Lang; labels: LearningLabels }) {
  const snapshot = useAllProgress();
  const [view, setView] = useLearningView();
  const [tab, setTab] = useState<Tab>('current');
  const [pickedStage, setPickedStage] = useState<number | null>(null);

  const startedRooms = ROOMS_METADATA.filter(r => snapshot(r.id).status === 'in-progress');
  // The last room only matters once it has progress. This also keeps the first
  // client render, which has no progress yet, equal to the server render.
  const lastRoomId = startedRooms.length > 0 || ROOMS_METADATA.some(r => snapshot(r.id).solved > 0)
    ? getLastRoomId()
    : null;
  const plan = planContinue(id => snapshot(id).status, lastRoomId);
  if (!plan) return null;

  const stages = getPathStages(plan.path.id);
  const nextStage = Math.max(0, stages.findIndex(s => s.rooms.some(r => r.id === plan.next?.id)));
  const stageIndex = pickedStage ?? nextStage;
  const stage = stages[stageIndex];
  const roomsProps = { snapshot, nextRoomId: plan.next?.id, lang, labels };
  const Rooms = view === 'map' ? RoomMap : RoomList;

  return (
    <section className="mb-8 rounded-xl border border-border-card bg-card-dark">
      <header className="flex flex-wrap items-end justify-between gap-x-6 border-b border-border-card px-5 pt-5 sm:px-7">
        <h1 className="pb-4 text-xl font-semibold text-neutral-200">{labels.title}</h1>
        <div className="flex gap-6">
          {(['current', 'started'] as const).map(id => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              onClick={() => setTab(id)}
              className={`-mb-px border-b-2 pb-4 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-accent-400 ${
                tab === id
                  ? 'border-accent-400 font-medium text-neutral-200'
                  : 'border-transparent text-neutral-500 hover:text-neutral-300'
              }`}
            >
              {id === 'current' ? labels.tabCurrent : labels.tabStarted}
              {id === 'started' && startedRooms.length > 0 && (
                <span className="ml-1.5 tabular-nums text-neutral-500">{startedRooms.length}</span>
              )}
            </button>
          ))}
        </div>
      </header>

      {tab === 'started' ? (
        <div className="px-2 sm:px-4">
          {startedRooms.length > 0 ? (
            <RoomList {...roomsProps} rooms={startedRooms} />
          ) : (
            <p className="px-3 py-10 text-sm text-neutral-500">{labels.startedEmpty}</p>
          )}
        </div>
      ) : (
        <>
          <div className="px-5 pt-6 sm:px-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-lg font-semibold text-neutral-200">{plan.path.title[lang]}</h2>
              <p className="text-sm tabular-nums text-neutral-500">
                {`${labels.roomsDone}: ${plan.completedCount} ${labels.of} ${plan.rooms.length}`}
              </p>
            </div>

            {/* Stage picker: each segment fills with the solved share of its tasks. */}
            <div className="mt-4 flex gap-1.5">
              {stages.map((s, i) => {
                const snaps = s.rooms.map(r => snapshot(r.id));
                const total = snaps.reduce((n, x) => n + x.total, 0);
                const solved = snaps.reduce((n, x) => n + x.solved, 0);
                const active = i === stageIndex;
                return (
                  <button
                    key={s.title.en}
                    type="button"
                    aria-pressed={active}
                    aria-label={`${labels.stage} ${i + 1}: ${s.title[lang]}`}
                    title={s.title[lang]}
                    onClick={() => setPickedStage(i)}
                    className="group flex-1 rounded py-2 text-left focus-visible:outline-2 focus-visible:outline-accent-400"
                  >
                    <span className={`block h-1.5 overflow-hidden rounded-full bg-muted ${active ? 'ring-1 ring-neutral-400 ring-offset-2 ring-offset-card-dark' : ''}`}>
                      <span
                        className="block h-full bg-accent-400"
                        style={{ width: `${total > 0 ? (solved / total) * 100 : 0}%` }}
                      />
                    </span>
                    <span className={`mt-2 block text-xs tabular-nums ${active ? 'text-neutral-200' : 'text-neutral-500 group-hover:text-neutral-300'}`}>
                      {i + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            <h3 className="mt-3 text-[15px] font-medium text-neutral-200">
              {`${labels.stage} ${stageIndex + 1}. ${stage.title[lang]}`}
            </h3>
          </div>

          <div className="px-2 sm:px-4">
            <Rooms {...roomsProps} rooms={stage.rooms} />
          </div>

          <footer className="flex flex-wrap items-center gap-3 border-t border-border-card px-5 py-4 sm:px-7">
            <ViewToggle view={view} onChange={setView} labels={labels} />
            <p className="hidden flex-1 text-xs text-neutral-500 md:block">
              {!plan.next ? labels.pathDone : view === 'map' ? labels.legend : ''}
            </p>
            <div className="ml-auto flex gap-3">
              <Link
                href={`/${lang}/paths/${plan.path.id}`}
                className="rounded-md border border-border-emphasis px-4 py-2 text-sm text-neutral-300 transition-colors hover:border-accent-500/50 hover:text-neutral-100"
              >
                {labels.viewPath}
              </Link>
              <Link
                href={plan.next ? `/${lang}/rooms/${plan.next.id}` : `/${lang}/paths`}
                className="flex items-center gap-1.5 rounded-md bg-accent-300 px-4 py-2 text-sm font-semibold text-accent-950 transition-colors hover:bg-accent-200"
              >
                {!plan.next ? labels.pickNextPath : plan.started ? labels.resume : labels.start}
                <ArrowRight size={15} />
              </Link>
            </div>
          </footer>
        </>
      )}
    </section>
  );
}
