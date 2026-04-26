import { LevelConfig, PlayerState } from './types';

const difficultyMultiplier = {
  Easy: 1,
  Medium: 1.25,
  Hard: 1.6,
  Expert: 2,
  Master: 2.5,
};

export const calculateScore = (level: LevelConfig, state: PlayerState, secondsRemaining: number) => {
  const completion = state.status === 'won' ? 500 : 0;
  const movesRemaining =
    level.constraints.maxMoves === undefined ? 0 : Math.max(0, level.constraints.maxMoves - state.movesUsed) * 12;
  const timeBonus = Math.max(0, secondsRemaining) * 5;
  const checkpointBonus = state.visitedCheckpointIds.length * 80;
  const optimalBonus =
    state.status === 'won' && level.optimalMoves && state.movesUsed <= level.optimalMoves ? 250 : 0;
  const penalties = state.invalidMoves * 25 + state.hintsUsed * 75;

  return Math.max(
    0,
    Math.round(
      (completion + movesRemaining + timeBonus + checkpointBonus + optimalBonus - penalties) *
        difficultyMultiplier[level.difficulty],
    ),
  );
};
