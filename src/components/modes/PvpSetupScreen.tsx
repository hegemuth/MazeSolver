import { Clock, Edit3, Star, Users } from 'lucide-react';
import { GlowButton } from '../shared/GlowButton';
import { MazeThumbnail } from '../shared/MazeThumbnail';

function PlayerPanel({ name, side }: { name: string; side: 'one' | 'two' }) {
  return (
    <section className={`versusPanel versusPanel-${side}`}>
      <header>
        <strong>{name}</strong>
        <div className="scoreStrip">
          <span>
            Score <Star size={16} fill="currentColor" /> 0
          </span>
          <span>
            Time <Clock size={16} /> 00:00
          </span>
        </div>
      </header>
      <MazeThumbnail level={5} variant="large" marks="plain" />
      <footer>
        <span className="avatarToken">P</span>
        <strong>{side === 'one' ? 'Explorer One' : 'Explorer Two'}</strong>
        <Edit3 size={18} />
        <small>Ready</small>
      </footer>
    </section>
  );
}

export function PvpSetupScreen({ onBack, onStart }: { onBack: () => void; onStart: () => void }) {
  return (
    <section className="screenStack versusScreen">
      <div className="screenHeading">
        <h1 className="adventureTitle">PVP Arena</h1>
        <p className="adventureSubtitle">Two explorers. One maze. Who reaches the goal first?</p>
      </div>
      <div className="versusLayout">
        <PlayerPanel name="Player 1" side="one" />
        <div className="versusCenter">
          <div className="versusNote">
            <Users size={36} />
            <p>Both players race through the same maze.</p>
          </div>
          <span className="vsBadge">VS</span>
          <div className="rulesNote">
            <strong>Rules</strong>
            <p>Be the first to reach the goal. No power-ups. Just your wits.</p>
          </div>
        </div>
        <PlayerPanel name="Player 2" side="two" />
      </div>
      <div className="centerActions">
        <GlowButton icon="play" variant="danger" onClick={onStart}>
          Start Match
        </GlowButton>
        <GlowButton icon="back" variant="secondary" onClick={onBack}>
          Back to Modes
        </GlowButton>
      </div>
    </section>
  );
}
