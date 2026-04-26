import { MazeLevel, MuseumGameState, Position } from './types';
import { getCheckpointTotal, tileKey } from './gameState';

export type RuleValidation = {
  allowed: boolean;
  message?: string;
};

export const getMazeTile = (level: MazeLevel, position: Position) => level.grid[position.row]?.[position.col];

export const validateMuseumMove = (level: MazeLevel, state: MuseumGameState, next: Position): RuleValidation => {
  if (state.isComplete) {
    return { allowed: false, message: 'The gallery path is already solved.' };
  }

  if (state.timeRemaining <= 0 && level.rules.timeLimitSeconds) {
    return { allowed: false, message: 'Time ran out. Restart the exhibit run.' };
  }

  const tile = getMazeTile(level, next);
  if (!tile || tile.type === 'wall') {
    return { allowed: false, message: 'A stone wall blocks that path.' };
  }

  if (level.rules.cannotRetraceSteps && state.visitedTiles.has(tileKey(next))) {
    return { allowed: false, message: 'Cannot retrace steps: that tile already glows.' };
  }

  if (level.rules.moveBudget !== undefined && state.movesUsed >= level.rules.moveBudget) {
    return { allowed: false, message: 'Move budget spent. Restart and try a cleaner route.' };
  }

  if (
    tile.type === 'finish' &&
    level.rules.mustVisitAllCheckpoints &&
    state.visitedCheckpoints.size < getCheckpointTotal(level)
  ) {
    return { allowed: false, message: 'Visit every checkpoint before reaching the goal.' };
  }

  return { allowed: true };
};
