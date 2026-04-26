import { MazeLevel, MazeTile } from '../types';

const W: MazeTile = { type: 'wall' };
const F: MazeTile = { type: 'floor' };
const S: MazeTile = { type: 'start' };
const G: MazeTile = { type: 'finish' };
const star = (starId: string): MazeTile => ({ type: 'star', starId });
const checkpoint = (checkpointId: string): MazeTile => ({ type: 'checkpoint', checkpointId });

export const sampleLevel: MazeLevel = {
  id: 'museum-gallery-01',
  name: 'Glowing Gallery Run',
  rows: 11,
  cols: 15,
  rules: {
    cannotRetraceSteps: true,
    mustVisitAllCheckpoints: true,
    moveBudget: 34,
    timeLimitSeconds: 150,
  },
  grid: [
    [W, W, W, W, W, W, W, W, W, W, W, W, W, W, W],
    [W, S, F, F, F, W, F, F, F, F, F, F, W, star('gold-1'), W],
    [W, F, W, W, F, W, F, W, W, W, W, F, W, F, W],
    [W, F, W, F, F, F, checkpoint('A'), F, F, F, W, F, F, F, W],
    [W, F, W, F, W, W, W, W, W, F, W, W, W, F, W],
    [W, F, F, F, W, star('violet-1'), F, F, W, F, F, F, W, F, W],
    [W, W, W, F, W, W, W, F, W, W, W, F, W, F, W],
    [W, star('gold-2'), F, F, F, F, W, F, F, F, W, F, F, F, W],
    [W, F, W, W, W, F, W, W, W, F, W, W, W, F, W],
    [W, F, F, F, W, F, F, F, checkpoint('B'), F, F, F, F, G, W],
    [W, W, W, W, W, W, W, W, W, W, W, W, W, W, W],
  ],
};
