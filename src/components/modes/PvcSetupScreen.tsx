import { Bot, Gauge, Timer } from 'lucide-react';
import { GlowButton } from '../shared/GlowButton';
import { MazeThumbnail } from '../shared/MazeThumbnail';

function RacePanel({ title, variant }: { title: string; variant: 'player' | 'ai' }) {
  return (
    <section className={`racePanel racePanel-${variant}`}>
      <header>
        <span className="avatarToken">{variant === 'ai' ? 'AI' : 'P'}</span>
        <strong>{title}</strong>
      </header>
      <MazeThumbnail level={3} variant="large" marks="plain" />
    </section>
  );
}

export function PvcSetupScreen({ onBack, onStart }: { onBack: () => void; onStart: () => void }) {
  return (
    <section className="screenStack versusScreen">
      <div className="screenHeading">
        <h1 className="adventureTitle">Player vs Computer</h1>
        <p className="adventureSubtitle">Race the AI and compare your strategy.</p>
      </div>
      <div className="pvcLayout">
        <aside className="statStack">
          <span>
            <Timer size={24} /> Time <b>00:00</b>
          </span>
          <span>
            <Gauge size={24} /> Moves <b>0</b>
          </span>
        </aside>
        <RacePanel title="Player" variant="player" />
        <div className="vsBadge">VS</div>
        <RacePanel title="AI Explorer" variant="ai" />
        <aside className="aiSettings">
          <h2>AI Settings</h2>
          <span>Difficulty <b>Medium</b></span>
          <div className="settingBars"><i /><i /><i /><i /></div>
          <span>Decision Speed <b>Normal</b></span>
          <Bot size={42} />
        </aside>
      </div>
      <div className="centerActions">
        <GlowButton icon="play" onClick={onStart}>
          Ready to Start
        </GlowButton>
        <GlowButton icon="back" variant="secondary" onClick={onBack}>
          Back to Modes
        </GlowButton>
      </div>
    </section>
  );
}
