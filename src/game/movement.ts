import { Direction, MazeLevel, MuseumGameState, Position } from './types';
import { cloneGameState, tileKey } from './gameState';
import { getMazeTile, validateMuseumMove } from './ruleEngine';

const deltas: Record<Direction, Position> = {
  up: { row: -1, col: 0 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 },
};

export const movePlayer = (level: MazeLevel, state: MuseumGameState, direction: Direction): MuseumGameState => {
  const delta = deltas[direction];
  const next = {
    row: state.playerPosition.row + delta.row,
    col: state.playerPosition.col + delta.col,
  };
  const validation = validateMuseumMove(level, state, next);

  if (!validation.allowed) {
    return {
      ...cloneGameState(state),
      failureReason: validation.message,
      feedback: validation.message ?? 'That move is blocked.',
    };
  }

  const nextState = cloneGameState(state);
  const tile = getMazeTile(level, next);

  nextState.playerPosition = next;
  nextState.path.push(next);
  nextState.visitedTiles.add(tileKey(next));
  nextState.movesUsed += 1;
  nextState.failureReason = undefined;
  nextState.feedback = 'Nice path. Keep exploring the gallery.';

  if (tile?.type === 'star') {
    nextState.collectedStars.add(tile.starId);
    nextState.feedback = 'Star collected.';
  }

  if (tile?.type === 'checkpoint') {
    nextState.visitedCheckpoints.add(tile.checkpointId);
    nextState.feedback = `Checkpoint ${tile.checkpointId} activated.`;
  }

  if (tile?.type === 'finish') {
    nextState.isComplete = true;
    nextState.feedback = 'Path solved. The exhibit lights up.';
  }

  return nextState;
};

export const undoMove = (level: MazeLevel, state: MuseumGameState): MuseumGameState => {
  if (state.path.length <= 1 || state.isComplete) {
    return state;
  }

  const nextPath = state.path.slice(0, -1);
  const nextVisited = new Set(nextPath.map(tileKey));
  const collectedStars = new Set<string>();
  const visitedCheckpoints = new Set<string>();

  nextPath.forEach((position) => {
    const tile = getMazeTile(level, position);
    if (tile?.type === 'star') {
      collectedStars.add(tile.starId);
    }
    if (tile?.type === 'checkpoint') {
      visitedCheckpoints.add(tile.checkpointId);
    }
  });

  return {
    ...state,
    playerPosition: nextPath[nextPath.length - 1],
    path: nextPath,
    visitedTiles: nextVisited,
    collectedStars,
    visitedCheckpoints,
    movesUsed: Math.max(0, state.movesUsed - 1),
    isComplete: false,
    failureReason: undefined,
    feedback: 'Step rewound.',
  };
};
