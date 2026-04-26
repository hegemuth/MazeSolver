import { Direction, LevelConfig, PlayerState, Position } from './types';
import { getNextPosition } from './engine';
import { getCheckpointIds, getTile, positionKey, samePosition } from './levelUtils';
import { validateMove } from './rules';

const directions: Direction[] = ['up', 'right', 'down', 'left'];

const findTarget = (level: LevelConfig, state: PlayerState): Position => {
  const requiredIds = level.rules.requiredCheckpointIds ?? [];
  const nextCheckpointId =
    level.rules.checkpointMode === 'ordered' ? requiredIds[state.visitedCheckpointIds.length] : undefined;
  const missingAnyCheckpoint =
    level.rules.checkpointMode === 'all' || level.rules.checkpointMode === 'some'
      ? getCheckpointIds(level).find((id) => !state.visitedCheckpointIds.includes(id))
      : undefined;

  for (let row = 0; row < level.grid.length; row += 1) {
    for (let col = 0; col < level.grid[row].length; col += 1) {
      const char = level.grid[row][col];
      const tile = level.legend[char];
      if (nextCheckpointId && tile.kind === 'checkpoint' && tile.id === nextCheckpointId) {
        return { row, col };
      }
      if (missingAnyCheckpoint && tile.kind === 'checkpoint' && tile.id === missingAnyCheckpoint) {
        return { row, col };
      }
      if (!nextCheckpointId && !missingAnyCheckpoint && tile.kind === 'finish') {
        return { row, col };
      }
    }
  }

  return state.position;
};

export const findHintPath = (level: LevelConfig, state: PlayerState): Direction[] => {
  const target = findTarget(level, state);
  const queue: Array<{
    position: Position;
    path: Direction[];
    history: Position[];
    visitedCheckpointIds: string[];
  }> = [
    {
      position: state.position,
      path: [],
      history: state.history,
      visitedCheckpointIds: state.visitedCheckpointIds,
    },
  ];
  const seen = new Set([`${positionKey(state.position)}|${state.visitedCheckpointIds.join('-')}`]);

  while (queue.length) {
    const current = queue.shift()!;
    if (samePosition(current.position, target)) {
      return current.path;
    }

    for (const direction of directions) {
      const next = getNextPosition(current.position, direction);
      const pretendState = {
        ...state,
        position: current.position,
        history: current.history,
        directions: [...state.directions, ...current.path],
        visitedCheckpointIds: current.visitedCheckpointIds,
      };
      if (validateMove(level, pretendState, next, direction)) {
        continue;
      }
      const tile = getTile(level, next);
      const visitedCheckpointIds =
        tile.kind === 'checkpoint' && tile.id && !current.visitedCheckpointIds.includes(tile.id)
          ? [...current.visitedCheckpointIds, tile.id]
          : current.visitedCheckpointIds;
      const key = `${positionKey(next)}|${visitedCheckpointIds.join('-')}`;
      if (!seen.has(key)) {
        seen.add(key);
        queue.push({
          position: next,
          path: [...current.path, direction],
          history: [...current.history, next],
          visitedCheckpointIds,
        });
      }
    }
  }

  return [];
};
