import { Direction, LevelConfig, PlayerState, Position, Tile } from './types';
import {
  getCheckpointIds,
  getTile,
  isInsideGrid,
  positionKey,
  samePosition,
} from './levelUtils';

const friendlyDirection = {
  up: 'up',
  down: 'down',
  left: 'left',
  right: 'right',
} satisfies Record<Direction, string>;

export const validateMove = (
  level: LevelConfig,
  state: PlayerState,
  nextPosition: Position,
  direction: Direction,
): string | null => {
  if (!isInsideGrid(level, nextPosition)) {
    return 'The robot cannot leave the maze.';
  }

  const currentTile = getTile(level, state.position);
  const nextTile = getTile(level, nextPosition);

  if (nextTile.kind === 'wall') {
    return 'That tile is blocked by an obstacle.';
  }

  if (state.crumbledTileKeys.includes(positionKey(nextPosition))) {
    return 'That crumble tile already fell away.';
  }

  if (currentTile.kind === 'oneWay' && currentTile.direction && currentTile.direction !== direction) {
    return `This arrow tile only lets you move ${friendlyDirection[currentTile.direction]}.`;
  }

  if (nextTile.kind === 'locked') {
    const requiredKey = nextTile.requiredKey ?? 'key';
    if (!state.keys.includes(requiredKey)) {
      return 'A matching key opens this locked path.';
    }
  }

  if (nextTile.kind === 'energy') {
    const cost = nextTile.energyCost ?? 2;
    if (state.energy < cost) {
      return 'The robot needs more energy for that zone.';
    }
  }

  if (level.rules.noRetrace && state.history.some((visited) => samePosition(visited, nextPosition))) {
    return 'This level does not allow retracing steps.';
  }

  const nextDirections = [...state.directions, direction];
  const forbidden = level.rules.forbiddenSequences?.find((sequence) => {
    if (sequence.length > nextDirections.length) {
      return false;
    }
    return sequence.every(
      (sequenceDirection, index) =>
        sequenceDirection === nextDirections[nextDirections.length - sequence.length + index],
    );
  });

  if (forbidden) {
    return `That move would complete a forbidden sequence: ${forbidden.join(', ')}.`;
  }

  if (level.constraints.maxMoves !== undefined && state.movesUsed + 1 > level.constraints.maxMoves) {
    return 'The move budget is empty.';
  }

  return null;
};

export const getMissingObjective = (level: LevelConfig, state: PlayerState, tile: Tile) => {
  if (tile.kind !== 'finish') {
    return null;
  }

  const checkpointMode = level.rules.checkpointMode ?? 'none';
  const allCheckpointIds = getCheckpointIds(level);
  const requiredIds = level.rules.requiredCheckpointIds?.length
    ? level.rules.requiredCheckpointIds
    : allCheckpointIds;

  if (checkpointMode === 'all') {
    const missing = allCheckpointIds.filter((id) => !state.visitedCheckpointIds.includes(id));
    if (missing.length) {
      return `Visit every checkpoint first. Missing: ${missing.join(', ')}.`;
    }
  }

  if (checkpointMode === 'some') {
    const hasAny = requiredIds.some((id) => state.visitedCheckpointIds.includes(id));
    if (!hasAny) {
      return 'Visit at least one checkpoint before finishing.';
    }
  }

  if (checkpointMode === 'ordered') {
    const nextRequired = requiredIds[state.visitedCheckpointIds.length];
    if (nextRequired) {
      return `Checkpoint ${nextRequired} must be reached before the finish.`;
    }
  }

  if (level.rules.requiredTileCount && state.history.length < level.rules.requiredTileCount) {
    return `Explore at least ${level.rules.requiredTileCount} tiles before finishing.`;
  }

  return null;
};
