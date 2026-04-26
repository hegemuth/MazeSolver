import { BarChart3, CircleHelp, Home, Info, Trophy } from 'lucide-react';

type TopNavProps = {
  onHome: () => void;
  onTutorial: () => void;
};

export function TopNav({ onHome, onTutorial }: TopNavProps) {
  return (
    <header className="museumTopNav">
      <button className="compassButton" onClick={onHome} aria-label="Home">
        <span className="compassNeedle" />
      </button>
      <nav className="navPill" aria-label="Main navigation">
        <button onClick={onHome}>
          <Home size={20} fill="currentColor" />
          Home
        </button>
        <button>
          <Info size={20} fill="currentColor" />
          About
        </button>
        <button onClick={onTutorial}>
          <CircleHelp size={20} fill="currentColor" />
          How to Play
        </button>
        <button>
          <Trophy size={20} fill="currentColor" />
          Achievements
        </button>
        <button>
          <BarChart3 size={20} fill="currentColor" />
          Leaderboards
        </button>
      </nav>
    </header>
  );
}
