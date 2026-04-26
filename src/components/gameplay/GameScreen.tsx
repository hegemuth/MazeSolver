import { useCallback, useEffect, useMemo, useState } from 'react';
import { Compass, Sparkles } from 'lucide-react';
import { createMuseumGameState } from '../../game/gameState';
import { sampleLevel } from '../../game/levels/sampleLevel';
import { movePlayer, undoMove } from '../../game/movement';
import { Direction, MuseumGameState } from '../../game/types';
import { ActiveRulesPanel } from './ActiveRulesPanel';
import { BottomControls } from './BottomControls';
import { GameHud } from './GameHud';
import { MazePixiRenderer } from './MazePixiRenderer';
import { RobotHelper } from './RobotHelper';

const keyToDirection: Record<string, Direction> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
};

export function GameScreen() {
  const level = sampleLevel;
  const [state, setState] = useState<MuseumGameState>(() => createMuseumGameState(level));

  const reset = useCallback(() => {
    setState(createMuseumGameState(level));
  }, [level]);

  const move = useCallback(
    (direction: Direction) => {
      setState((current) => movePlayer(level, current, direction));
    },
    [level],
  );

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const direction = keyToDirection[event.key];
      if (!direction) {
        return;
      }
      event.preventDefault();
      move(direction);
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [move]);

  useEffect(() => {
    if (!level.rules.timeLimitSeconds || state.isComplete) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setState((current) => {
        if (current.isComplete || current.timeRemaining <= 0) {
          return current;
        }

        const timeRemaining = current.timeRemaining - 1;
        return {
          ...current,
          timeRemaining,
          failureReason: timeRemaining <= 0 ? 'Time ran out. Restart the exhibit run.' : current.failureReason,
          feedback: timeRemaining <= 0 ? 'Time ran out. Restart the exhibit run.' : current.feedback,
        };
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [level.rules.timeLimitSeconds, state.isComplete]);

  const helperMessage = useMemo(() => {
    if (state.isComplete) {
      return 'Brilliant solve. The gallery route is complete.';
    }

    if (state.failureReason) {
      return state.failureReason;
    }

    return state.feedback;
  }, [state.feedback, state.failureReason, state.isComplete]);

  const requestHint = () => {
    setState((current) => ({
      ...current,
      feedback: 'Hint: collect both glowing checkpoints before you touch the goal.',
      failureReason: undefined,
    }));
  };

  return (
    <main className="museumShell">
      <div className="museumBackdrop" aria-hidden="true" />

      <header className="museumTitle">
        <Compass size={54} />
        <div>
          <span>{level.name}</span>
          <h1>Pathfinder Maze Solver</h1>
        </div>
        <Sparkles size={28} />
      </header>

      <GameHud level={level} state={state} />

      <section className="museumGameLayout">
        <div className="mazeFocus">
          <MazePixiRenderer level={level} state={state} />
          <div className={`stateRibbon ${state.isComplete ? 'isComplete' : state.failureReason ? 'isBlocked' : ''}`}>
            {helperMessage}
          </div>
        </div>
        <ActiveRulesPanel level={level} />
      </section>

      <section className="lowerHud">
        <RobotHelper message={helperMessage} />
        <BottomControls
          canUndo={state.path.length > 1 && !state.isComplete}
          onHint={requestHint}
          onRestart={reset}
          onUndo={() => setState((current) => undoMove(level, current))}
        />
      </section>
    </main>
  );
}
