/**
 * Room-level guards for `ai-operating-systems`: wiring, path position, task mix,
 * term coverage, glossary references, and the screenshot the theory reads.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { ROOMS_METADATA } from '../metadata';
import { PATHS_METADATA } from '../paths';
import { ROOM_TASKS } from '../index';
import { GLOSSARY } from '../../glossary';

const ROOM_ID = 'ai-operating-systems';
const theorySource = readFileSync(
  join(process.cwd(), 'src/components/theory/AiOperatingSystemsTheory.tsx'),
  'utf8'
);

describe(`room ${ROOM_ID}`, () => {
  it('sits between MCP and swarm management in the agentic-systems path', () => {
    expect(ROOMS_METADATA.find(r => r.id === ROOM_ID)!.pathIds).toContain('agentic-systems');
    const { roomIds } = PATHS_METADATA.find(p => p.id === 'agentic-systems')!;
    const idx = roomIds.indexOf(ROOM_ID);
    expect(roomIds[idx - 1]).toBe('mcp-tool-ecosystems');
    expect(roomIds[idx + 1]).toBe('agentic-swarm-management');
  });

  it('has a varied task mix with at least two exact-term inputs', () => {
    const types = ROOM_TASKS[ROOM_ID].map(t => t.type);
    expect(types.filter(t => t === 'input').length).toBeGreaterThanOrEqual(2);
    for (const required of ['categorize', 'sorting', 'mentor', 'scenario', 'multiple-select'] as const) {
      expect(types).toContain(required);
    }
  });

  it('states every exact-term answer in the theory, in both locales', () => {
    for (const term of ['принцип наименьших привилегий', 'least privilege', 'Контейнер — это', 'A container is', 'планировщик (scheduler)', 'the scheduler']) {
      expect(theorySource).toContain(term);
    }
  });

  it('references only glossary terms that exist', () => {
    const ids = [...theorySource.matchAll(/<Term id="([^"]+)"/g)].map(m => m[1]);
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) expect(GLOSSARY[id], id).toBeDefined();
  });

  it('ships six chapters in both locales', () => {
    const nums = (re: RegExp) => [...theorySource.matchAll(re)].map(m => Number(m[1]));
    expect(nums(/'Глава (\d+):/g)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(nums(/'Chapter (\d+):/g)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('ships its screenshot', () => {
    const shots = [...theorySource.matchAll(/\$\{SHOTS\}\/([\w.-]+)/g)].map(m => m[1]);
    expect(shots).toHaveLength(1);
    expect(existsSync(join(process.cwd(), 'public/images/rooms', ROOM_ID, shots[0]))).toBe(true);
  });
});
