import { describe, expect, it } from 'vitest';
import { ROOMS_METADATA } from '@/data/rooms';
import { sortRooms } from '@/lib/sortRooms';

describe('sortRooms', () => {
  const rooms = [
    { id: 'a', addedAt: '2026-03-29' },
    { id: 'b', addedAt: '2027-01-01' },
    { id: 'c', addedAt: '2026-03-29' },
  ];

  it('puts the newest first and keeps the order of same-day rooms', () => {
    expect(sortRooms(rooms, 'newest').map(room => room.id)).toEqual(['b', 'a', 'c']);
  });

  it('keeps the curriculum order and does not change the input', () => {
    sortRooms(rooms, 'newest');
    expect(sortRooms(rooms, 'curriculum').map(room => room.id)).toEqual(['a', 'b', 'c']);
  });

  it('every room has a real YYYY-MM-DD date', () => {
    const bad = ROOMS_METADATA.filter(({ addedAt }) => {
      const date = new Date(`${addedAt}T00:00:00Z`);
      return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== addedAt;
    });
    expect(bad.map(room => room.id)).toEqual([]);
  });
});
