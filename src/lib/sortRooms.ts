export type RoomSort = 'curriculum' | 'newest';

/**
 * Orders rooms for the catalog. `curriculum` keeps the order of `ROOMS_METADATA`;
 * `newest` puts the latest `addedAt` first. Rooms added on the same day keep
 * their curriculum order, because `Array.prototype.sort` is stable.
 */
export function sortRooms<T extends { addedAt: string }>(rooms: readonly T[], sort: RoomSort): T[] {
  if (sort === 'curriculum') return [...rooms];
  return [...rooms].sort((a, b) => b.addedAt.localeCompare(a.addedAt));
}
