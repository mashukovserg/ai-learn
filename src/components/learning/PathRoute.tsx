"use client";

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getPathStages } from '@/data/rooms';
import { useAllProgress } from '@/hooks/useAllProgress';
import type { Lang } from '@/types/lang';
import type { LearningLabels } from './labels';
import { RoomList, RoomMap } from './StageRooms';
import ViewToggle, { useLearningView } from './ViewToggle';

/** Whole path, stage by stage, with the same map/list views as the dashboard. */
export default function PathRoute({ pathId, lang, labels }: {
  pathId: string;
  lang: Lang;
  labels: LearningLabels;
}) {
  const snapshot = useAllProgress();
  const [view, setView] = useLearningView();

  const stages = getPathStages(pathId);
  const rooms = stages.flatMap(s => s.rooms);
  const next = rooms.find(r => snapshot(r.id).status === 'in-progress')
    ?? rooms.find(r => snapshot(r.id).status !== 'completed');
  const started = rooms.some(r => snapshot(r.id).solved > 0);
  const doneIn = (list: typeof rooms) => list.filter(r => snapshot(r.id).status === 'completed').length;
  const Rooms = view === 'map' ? RoomMap : RoomList;

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        {next && (
          <Link
            href={`/${lang}/rooms/${next.id}`}
            className="flex items-center gap-1.5 rounded-md bg-accent-300 px-4 py-2 text-sm font-semibold text-accent-950 transition-colors hover:bg-accent-200"
          >
            {started ? labels.resume : labels.start}
            <ArrowRight size={15} />
          </Link>
        )}
        <p className="text-sm tabular-nums text-neutral-500">
          {next ? `${labels.roomsDone}: ${doneIn(rooms)} ${labels.of} ${rooms.length}` : labels.pathDone}
        </p>
        <div className="ml-auto">
          <ViewToggle view={view} onChange={setView} labels={labels} />
        </div>
      </div>

      {view === 'map' && <p className="mb-4 text-xs text-neutral-500">{labels.legend}</p>}

      {stages.map((stage, i) => (
        <section key={stage.title.en} className="border-t border-border-card pt-5 pb-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-semibold text-neutral-200">
              {`${labels.stage} ${i + 1}. ${stage.title[lang]}`}
            </h2>
            <span className="shrink-0 text-sm tabular-nums text-neutral-500">
              {`${doneIn(stage.rooms)}/${stage.rooms.length}`}
            </span>
          </div>
          <Rooms rooms={stage.rooms} snapshot={snapshot} nextRoomId={next?.id} lang={lang} labels={labels} />
        </section>
      ))}
    </>
  );
}
