import { createElement } from 'react';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { getRoomIcon } from '@/components/roomVisuals';
import type { LocalizedRoomMetadata } from '@/data/rooms';
import type { RoomSnapshot } from '@/hooks/useAllProgress';
import type { Lang } from '@/types/lang';
import TaskStack from './TaskStack';
import type { LearningLabels } from './labels';

interface RoomsProps {
  rooms: LocalizedRoomMetadata[];
  snapshot: (roomId: string) => RoomSnapshot;
  nextRoomId?: string;
  lang: Lang;
  labels: LearningLabels;
}

function RoomMeta({ room, snapshot, isNext, lang, labels }: {
  room: LocalizedRoomMetadata;
  snapshot: RoomSnapshot;
  isNext: boolean;
  lang: Lang;
  labels: LearningLabels;
}) {
  const { solved, total, status } = snapshot;
  return (
    <>
      {isNext && <span className="block text-xs font-medium text-accent-300">{labels.nextRoom}</span>}
      <span className="block text-xs tabular-nums text-neutral-500">
        {status === 'completed' ? `${labels.completed} · ` : ''}
        {`${labels.tasksDone} ${solved}/${total} · `}
        <span className="whitespace-nowrap">{room.time[lang]}</span>
      </span>
    </>
  );
}

/** Zigzag route of task stacks. Below `sm` it becomes a straight vertical route. */
export function RoomMap({ rooms, snapshot, nextRoomId, lang, labels }: RoomsProps) {
  return (
    <ol className="relative isolate py-4">
      {rooms.map((room, i) => {
        const snap = snapshot(room.id);
        const onRight = i % 2 === 0;
        const isNext = room.id === nextRoomId;
        const trace = snap.status === 'completed' ? 'stroke-accent-500' : 'stroke-border-emphasis';

        return (
          <li key={room.id} className="relative h-36 sm:h-44">
            {/* Trace to the next room: starts at this ground plate, ends at the next one. */}
            {i < rooms.length - 1 && (
              <>
                <span
                  aria-hidden="true"
                  className={`absolute left-12 bottom-[25px] h-full w-0.5 translate-y-full -translate-x-1/2 sm:hidden ${
                    snap.status === 'completed' ? 'bg-accent-500' : 'bg-border-emphasis'
                  }`}
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute left-[36%] bottom-[34px] hidden h-full w-[28%] translate-y-full sm:block"
                >
                  <path
                    d={onRight ? 'M100 0L0 100' : 'M0 0L100 100'}
                    vectorEffect="non-scaling-stroke"
                    strokeWidth={2}
                    strokeDasharray={snap.status === 'completed' ? undefined : '3 6'}
                    className={trace}
                  />
                </svg>
              </>
            )}

            <Link
              href={`/${lang}/rooms/${room.id}`}
              className={`group relative z-10 flex h-full items-center gap-4 rounded-lg outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent-400 ${
                onRight
                  ? 'sm:ml-[calc(64%-64px)]'
                  : 'sm:w-[calc(36%+64px)] sm:flex-row-reverse sm:text-right'
              }`}
            >
              <TaskStack
                solved={snap.solved}
                total={snap.total}
                icon={room.icon}
                isNext={isNext}
                className="w-24 shrink-0 self-end sm:w-32"
              />
              <span className="min-w-0 space-y-1">
                <span className="block text-sm font-medium leading-snug text-neutral-300 transition-colors group-hover:text-neutral-100 sm:text-[15px]">
                  {room.title[lang]}
                </span>
                <RoomMeta room={room} snapshot={snap} isNext={isNext} lang={lang} labels={labels} />
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

function RingIcon({ room, snapshot }: { room: LocalizedRoomMetadata; snapshot: RoomSnapshot }) {
  const { solved, total } = snapshot;
  const share = total > 0 ? solved / total : 0;
  return (
    <span className="relative flex size-12 shrink-0 items-center justify-center text-neutral-400">
      <svg viewBox="0 0 48 48" aria-hidden="true" className="absolute inset-0 -rotate-90 fill-none">
        <circle cx={24} cy={24} r={21} strokeWidth={3} className="stroke-muted" />
        {share > 0 && (
          <circle
            cx={24} cy={24} r={21} strokeWidth={3} pathLength={100}
            strokeDasharray={`${share * 100} 100`}
            className="stroke-accent-400"
          />
        )}
      </svg>
      {createElement(getRoomIcon(room.icon), { size: 19, strokeWidth: 1.75 })}
    </span>
  );
}

/** The same rooms as rows with a progress ring and the room description. */
export function RoomList({ rooms, snapshot, nextRoomId, lang, labels }: RoomsProps) {
  return (
    <ul className="py-3">
      {rooms.map(room => {
        const snap = snapshot(room.id);
        const isNext = room.id === nextRoomId;
        return (
          <li key={room.id}>
            <Link
              href={`/${lang}/rooms/${room.id}`}
              className={`group flex items-center gap-4 rounded-lg px-3 py-3.5 transition-colors hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-accent-400 ${
                isNext ? 'bg-muted/50' : ''
              }`}
            >
              <RingIcon room={room} snapshot={snap} />
              <span className="min-w-0 flex-1 space-y-1">
                <span className="block text-[15px] font-medium leading-snug text-neutral-300 group-hover:text-neutral-100">
                  {room.title[lang]}
                </span>
                <span className="line-clamp-2 text-sm leading-relaxed text-neutral-500">{room.description[lang]}</span>
                <RoomMeta room={room} snapshot={snap} isNext={isNext} lang={lang} labels={labels} />
              </span>
              {isNext && (
                <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-300 text-accent-950">
                  <Play size={15} fill="currentColor" />
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
