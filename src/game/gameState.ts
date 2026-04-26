import { MazeLevel, MuseumGameState, Position } from './types';

export const tileKey = (position: Position) => `${position.row}:${position.col}`;

export const samePosition = (a: Position, b: Position) => a.row === b.row && a.col === b.col;

export const findStartPosition = (level: MazeLevel): Position => {
  for (let row = 0; row < level.rows; row += 1) {
    for (let col = 0; col < level.cols; col += 1) {
      if (level.grid[row][col].type === 'start') {
        return { row, col };
      }
    }
  }

  return { row: 0, col: 0 };
};

export const getCheckpointTotal = (level: MazeLevel) =>
  level.grid.flat().filter((tile) => tile.type === 'checkpoint').length;

export const getStarTotal = (level: MazeLevel) => level.grid.flat().filter((tile) => tile.type === 'star').length;

export const createMuseumGameState = (level: MazeLevel): MuseumGameState => {
  const start = findStartPosition(level);

  return {
    playerPosition: start,
    path: [start],
    visitedTiles: new Set([tileKey(start)]),
    collectedStars: new Set(),
    visitedCheckpoints: new Set(),
    movesUsed: 0,
    timeRemaining: level.rules.timeLimitSeconds ?? 0,
    isComplete: false,
    feedback: 'Follow the glowing route through the exhibit.',
  };
};

export const cloneGameState = (state: MuseumGameState): MuseumGameState => ({
  ...state,
  path: [...state.path],
  visitedTiles: new Set(state.visitedTiles),
  collectedStars: new Set(state.collectedStars),
  visitedCheckpoints: new Set(state.visitedCheckpoints),
});
