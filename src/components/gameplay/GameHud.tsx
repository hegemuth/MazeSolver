import { Clock, Footprints, MapPinned, Star } from 'lucide-react';
import { MazeLevel, MuseumGameState } from '../../game/types';
import { getCheckpointTotal, getStarTotal } from '../../game/gameState';

const formatTime = (seconds: number) => {
  const mins = Math.floor(Math.max(0, seconds) / 60)
    .toString()
    .padStart(2, '0');
  const secs = Math.floor(Math.max(0, seconds) % 60)
    .toString()
    .padStart(2, '0');

  return `${mins}:${secs}`;
};

export function GameHud({ level, state }: { level: MazeLevel; state: MuseumGameState }) {
  const moveBudget = level.rules.moveBudget ?? 0;

  return (
    <section className="museumHud" aria-label="game status">
      <div className="hudItem">
        <Star size={30} />
        <span>Stars Collected</span>
        <strong>
          {state.collectedStars.size} / {getStarTotal(level)}
        </strong>
      </div>
      <div className="hudItem">
        <MapPinned size={30} />
        <span>Checkpoints</span>
        <strong>
          {state.visitedCheckpoints.size} / {getCheckpointTotal(level)}
        </strong>
      </div>
      <div className="hudItem">
        <Footprints size={30} />
        <span>Moves</span>
        <strong>
          {state.movesUsed} / {moveBudget}
        </strong>
      </div>
      <div className="hudItem">
        <Clock size={30} />
        <span>Time</span>
        <strong>{formatTime(state.timeRemaining)}</strong>
      </div>
    </section>
  );
}
