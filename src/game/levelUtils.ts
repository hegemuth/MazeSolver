import { LevelConfig, Position, Tile } from './types';

export const samePosition = (a: Position, b: Position) => a.row === b.row && a.col === b.col;

export const positionKey = (position: Position) => `${position.row},${position.col}`;

export const findTilePosition = (level: LevelConfig, kind: Tile['kind']): Position => {
  for (let row = 0; row < level.grid.length; row += 1) {
    for (let col = 0; col < level.grid[row].length; col += 1) {
      if (getTile(level, { row, col }).kind === kind) {
        return { row, col };
      }
    }
  }
  throw new Error(`Missing ${kind} tile in level ${level.id}`);
};

export const getTile = (level: LevelConfig, position: Position): Tile => {
  const char = level.grid[position.row]?.[position.col];
  if (!char) {
    return { kind: 'wall' };
  }
  return level.legend[char] ?? { kind: 'wall' };
};

export const isInsideGrid = (level: LevelConfig, position: Position) =>
  position.row >= 0 &&
  position.row < level.grid.length &&
  position.col >= 0 &&
  position.col < level.grid[0].length;

export const getCheckpointIds = (level: LevelConfig) => {
  const ids: string[] = [];
  for (let row = 0; row < level.grid.length; row += 1) {
    for (let col = 0; col < level.grid[row].length; col += 1) {
      const tile = getTile(level, { row, col });
      if (tile.kind === 'checkpoint' && tile.id) {
        ids.push(tile.id);
      }
    }
  }
  return ids;
};

export const getTeleportPartner = (level: LevelConfig, source: Tile): Position | null => {
  if (!source.targetId) {
    return null;
  }

  for (let row = 0; row < level.grid.length; row += 1) {
    for (let col = 0; col < level.grid[row].length; col += 1) {
      const tile = getTile(level, { row, col });
      if (tile.kind === 'teleport' && tile.id === source.targetId) {
        return { row, col };
      }
    }
  }

  return null;
};

export const directionDelta = {
  up: { row: -1, col: 0 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 },
} as const;
