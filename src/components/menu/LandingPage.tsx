import { Compass, Sparkles } from 'lucide-react';
import { GlowButton } from '../shared/GlowButton';

type LandingPageProps = {
  onStart: () => void;
  onTutorial: () => void;
};

export function LandingPage({ onStart, onTutorial }: LandingPageProps) {
  return (
    <section className="landingScreen">
      <div className="landingCompass">
        <Compass size={82} />
      </div>
      <h1 className="adventureTitle">Pathfinder Maze Solver</h1>
      <p className="adventureSubtitle">
        Train logical thinking, solve maze puzzles, and learn to navigate constraints.
      </p>
      <div className="landingActions">
        <GlowButton icon="play" onClick={onStart}>
          Start
        </GlowButton>
        <GlowButton variant="secondary" onClick={onTutorial}>
          <Sparkles size={20} />
          Tutorial
        </GlowButton>
      </div>
    </section>
  );
}
