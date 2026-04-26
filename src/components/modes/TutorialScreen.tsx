import { Flag, Keyboard, Lightbulb, Route, Sparkles, Star } from 'lucide-react';
import { GlowButton } from '../shared/GlowButton';
import { MazeThumbnail } from '../shared/MazeThumbnail';
import { ParchmentCard } from '../shared/ParchmentCard';

const tutorialCards = [
  { title: 'Move with arrow keys', text: 'Use keyboard arrows or WASD to guide the explorer.', icon: Keyboard },
  { title: 'Reach the goal', text: 'Find a valid path from start to finish.', icon: Flag },
  { title: 'Collect stars/checkpoints', text: 'Some mazes ask you to visit special tiles first.', icon: Star },
  { title: 'Follow active rules', text: 'Read the exhibit rule before choosing your route.', icon: Route },
  { title: 'Use hints carefully', text: 'Hints can help, but smart planning earns stronger scores.', icon: Lightbulb },
];

export function TutorialScreen({ onDemo, onBack }: { onDemo: () => void; onBack: () => void }) {
  return (
    <section className="screenStack tutorialScreen">
      <div className="screenHeading">
        <h1 className="adventureTitle">How to Play</h1>
        <p className="adventureSubtitle">Learn the basics before you begin.</p>
      </div>
      <div className="tutorialLayout">
        <ParchmentCard className="tutorialMaze" color="cyan">
          <MazeThumbnail level={2} variant="large" marks="checkpoints" />
        </ParchmentCard>
        <div className="tutorialCards">
          {tutorialCards.map(({ title, text, icon: Icon }, index) => (
            <ParchmentCard key={title} className="tutorialCard" color={index % 2 ? 'purple' : 'green'}>
              <Icon size={34} />
              <span>
                <strong>{title}</strong>
                <p>{text}</p>
              </span>
            </ParchmentCard>
          ))}
        </div>
      </div>
      <div className="centerActions">
        <GlowButton icon="play" onClick={onDemo}>
          Try Demo
        </GlowButton>
        <GlowButton variant="secondary" icon="back" onClick={onBack}>
          Back
        </GlowButton>
        <Sparkles className="ambientSparkle" size={28} />
      </div>
    </section>
  );
}
