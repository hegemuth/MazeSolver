import { Crown, Leaf, Mountain, Navigation, Play, Star } from 'lucide-react';
import { DifficultyDefinition } from '../../data/difficulties';
import { ParchmentCard } from '../shared/ParchmentCard';

const icons = {
  sprout: Leaf,
  compass: Navigation,
  mountain: Mountain,
  crown: Crown,
  laurel: Star,
};

export function DifficultyCard({ difficulty, onStart }: { difficulty: DifficultyDefinition; onStart: () => void }) {
  const Icon = icons[difficulty.icon];

  return (
    <ParchmentCard className="difficultyCard" color={difficulty.color} onClick={undefined}>
      <span className={`roundIcon glow-${difficulty.color}`}>
        <Icon size={40} fill="currentColor" />
      </span>
      <strong>{difficulty.title}</strong>
      <div className="starRow">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} size={18} fill={index < difficulty.stars ? 'currentColor' : 'none'} />
        ))}
      </div>
      <p>{difficulty.description}</p>
      <small>Best for {difficulty.bestFor}</small>
      <button className="miniStart" onClick={onStart}>
        <Play size={18} fill="currentColor" /> Start
      </button>
    </ParchmentCard>
  );
}
