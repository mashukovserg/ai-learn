import { describe, expect, it } from 'vitest';
import { seededShuffle } from '../seededShuffle';
import { ROOM_TASKS } from '@/data/rooms/tasks';

describe('seededShuffle', () => {
  it('gives the same order on every call and keeps all items', () => {
    const items = ['a', 'b', 'c', 'd', 'e'];
    expect(seededShuffle(items)).toEqual(seededShuffle(items));
    expect([...seededShuffle(items)].sort()).toEqual(items);
    expect(items).toEqual(['a', 'b', 'c', 'd', 'e']);
  });

  it('handles lists with no other order', () => {
    expect(seededShuffle([])).toEqual([]);
    expect(seededShuffle(['a'])).toEqual(['a']);
  });

  it('never starts a timeline task in the solved order', () => {
    let checked = 0;
    for (const [room, tasks] of Object.entries(ROOM_TASKS)) {
      for (const task of tasks) {
        if (task.type !== 'timeline') continue;
        for (const lang of ['en', 'ru'] as const) {
          const order = (task.timeline?.correctOrder ?? []).map(label => label[lang]);
          expect(seededShuffle(order), `${room}#${task.id} ${lang}`).not.toEqual(order);
          checked++;
        }
      }
    }
    expect(checked).toBeGreaterThan(0);
  });
});
