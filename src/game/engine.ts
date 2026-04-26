import { Direction, GameStatus, LevelConfig, MoveResult, PlayerState, Position } from './types';
import {
  directionDelta,
  findTilePosition,
  getTeleportPartner,
  getTile,
  positionKey,
} from './levelUtils';
import { getMissingObjective, validateMove } from './rules';

export const createInitialState = (level: LevelConfig): PlayerState => {
  const start = findTilePosition(level, 'start');
  return {
    position: start,
    history: [start],
    directions: [],
    visitedCheckpointIds: [],
    keys: [],
    usedBonusTileKeys: [],
    crumbledTileKeys: [],
    movesUsed: 0,
    invalidMoves: 0,
    hintsUsed: 0,
    energy: 8,
    status: 'playing',
    feedback: {
      text: 'Guide the robot to the finish.',
      tone: 'info',
    },
    startedAt: Date.now(),
  };
};

export const getNextPosition = (position: Position, direction: Direction): Position => {
  const delta = directionDelta[direction];
  return {
    row: position.row + delta.row,
    col: position.col + delta.col,
  };
};

export const applyMove = (
  level: LevelConfig,
  state: PlayerState,
  direction: Direction,
): { state: PlayerState; result: MoveResult } => {
  if (state.status !== 'playing') {
    return {
      state,
      result: {
        accepted: false,
        feedback: state.feedback,
      },
    };
  }

  const nextPosition = getNextPosition(state.position, direction);
  const blockedReason = validateMove(level, state, nextPosition, direction);

  if (blockedReason) {
    const nextState: PlayerState = {
      ...state,
      invalidMoves: state.invalidMoves + 1,
      feedback: {
        text: blockedReason,
        tone: 'blocked',
      },
    };
    return {
      state: nextState,
      result: {
        accepted: false,
        feedback: nextState.feedback,
      },
    };
  }

  let landingPosition = nextPosition;
  let landingTile = getTile(level, landingPosition);
  const history = [...state.history, nextPosition];
  const visitedCheckpointIds = [...state.visitedCheckpointIds];
  const keys = [...state.keys];
  const usedBonusTileKeys = [...state.usedBonusTileKeys];
  const crumbledTileKeys = [...state.crumbledTileKeys];
  let moveBudgetBonus = 0;
  let energy = state.energy;
  let feedbackText = 'Nice move.';
  let feedbackTone: PlayerState['feedback']['tone'] = 'info';

  if (landingTile.kind === 'teleport') {
    const partner = getTeleportPartner(level, landingTile);
    if (partner) {
      landingPosition = partner;
      landingTile = getTile(level, partner);
      history.push(partner);
      feedbackText = 'Teleporter jump!';
    }
  }

  if (landingTile.kind === 'checkpoint' && landingTile.id && !visitedCheckpointIds.includes(landingTile.id)) {
    const requiredIds = level.rules.requiredCheckpointIds ?? [];
    if (level.rules.checkpointMode === 'ordered') {
      const expected = requiredIds[visitedCheckpointIds.length];
      if (expected === landingTile.id) {
        visitedCheckpointIds.push(landingTile.id);
        feedbackText = `Checkpoint ${landingTile.id} reached.`;
        feedbackTone = 'success';
      } else {
        feedbackText = `That checkpoint is for later. Find ${expected} first.`;
        feedbackTone = 'warning';
      }
    } else {
      visitedCheckpointIds.push(landingTile.id);
      feedbackText = `Checkpoint ${landingTile.id} reached.`;
      feedbackTone = 'success';
    }
  }

  if (landingTile.kind === 'key') {
    const keyId = landingTile.id ?? 'key';
    if (!keys.includes(keyId)) {
      keys.push(keyId);
      feedbackText = 'Key collected.';
      feedbackTone = 'success';
    }
  }

  if (landingTile.kind === 'energy') {
    energy -= landingTile.energyCost ?? 2;
    feedbackText = 'Energy zone crossed.';
  }

  if (landingTile.kind === 'bonus') {
    const tileKey = positionKey(landingPosition);
    if (landingTile.reusable || !usedBonusTileKeys.includes(tileKey)) {
      moveBudgetBonus = landingTile.bonusMoves ?? 3;
      usedBonusTileKeys.push(tileKey);
      feedbackText = `Move bonus +${moveBudgetBonus}.`;
      feedbackTone = 'success';
    }
  }

  const previousTile = getTile(level, state.position);
  if (previousTile.kind === 'crumble') {
    crumbledTileKeys.push(positionKey(state.position));
  }

  const movesUsed = state.movesUsed + 1 - moveBudgetBonus;
  let status: GameStatus = state.status;
  let endedAt = state.endedAt;

  const missingObjective = getMissingObjective(level, { ...state, visitedCheckpointIds, history }, landingTile);
  if (landingTile.kind === 'finish') {
    if (missingObjective) {
      feedbackText = missingObjective;
      feedbackTone = 'warning';
    } else {
      status = 'won';
      endedAt = Date.now();
      feedbackText = 'Puzzle solved!';
      feedbackTone = 'success';
    }
  }

  const maxMoves = level.constraints.maxMoves;
  if (status === 'playing' && maxMoves !== undefined && movesUsed >= maxMoves) {
    status = 'failed';
    endedAt = Date.now();
    feedbackText = 'Move budget exhausted.';
    feedbackTone = 'blocked';
  }

  const nextState: PlayerState = {
    ...state,
    position: landingPosition,
    history,
    directions: [...state.directions, direction],
    visitedCheckpointIds,
    keys,
    usedBonusTileKeys,
    crumbledTileKeys,
    movesUsed,
    energy,
    status,
    endedAt,
    feedback: {
      text: feedbackText,
      tone: feedbackTone,
    },
  };

  return {
    state: nextState,
    result: {
      accepted: true,
      feedback: nextState.feedback,
      completed: status === 'won',
      failed: status === 'failed',
    },
  };
};
