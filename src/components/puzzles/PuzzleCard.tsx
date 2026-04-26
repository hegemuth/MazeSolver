import { Lock, Play, Star } from 'lucide-react';
import { PuzzleDefinition } from '../../data/puzzles';
import { MazeThumbnail } from '../shared/MazeThumbnail';
import { ParchmentCard } from '../shared/ParchmentCard';

export function PuzzleCard({ puzzle, onClick }: { puzzle: PuzzleDefinition; onClick: () => void }) {
  return (
    <ParchmentCard className="puzzleCard" color={puzzle.locked ? 'purple' : 'cyan'}>
      <strong>{puzzle.title}</strong>
      <MazeThumbnail level={puzzle.id} variant="small" marks="plain" />
      <span className="starRow">
        {Array.from({ length: 3 }, (_, index) => (
          <Star key={index} size={18} fill={index < puzzle.stars ? 'currentColor' : 'none'} />
        ))}
      </span>
      <button className="roundPlay" onClick={onClick} disabled={puzzle.locked} aria-label={`${puzzle.title} play`}>
        {puzzle.locked ? <Lock size={20} /> : <Play size={22} fill="currentColor" />}
      </button>
    </ParchmentCard>
  );
}
