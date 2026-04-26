import { Castle, Grid2X2, Leaf, Lightbulb } from 'lucide-react';
import { PUZZLE_COLLECTIONS, PUZZLES } from '../../data/puzzles';
import { Breadcrumbs } from '../shared/Breadcrumbs';
import { GlowButton } from '../shared/GlowButton';
import { PuzzleCard } from './PuzzleCard';

const collectionIcons = { sprout: Leaf, lightbulb: Lightbulb, castle: Castle, grid: Grid2X2 };

export function PuzzleGallery({ onBack, onPuzzle }: { onBack: () => void; onPuzzle: (id: number) => void }) {
  return (
    <section className="screenStack">
      <Breadcrumbs items={[{ label: 'Puzzles' }]} />
      <div className="screenHeading">
        <h1 className="adventureTitle">Puzzle Gallery</h1>
        <p className="adventureSubtitle">Choose a handcrafted maze and begin your adventure.</p>
      </div>
      <div className="puzzleGalleryLayout">
        <aside className="collectionSidebar">
          <h2>Puzzle Collections</h2>
          {PUZZLE_COLLECTIONS.map((collection) => {
            const Icon = collectionIcons[collection.icon as keyof typeof collectionIcons];
            return (
              <button key={collection.label}>
                <Icon size={24} />
                <span>
                  <strong>{collection.label}</strong>
                  <small>{collection.progress} ★</small>
                </span>
              </button>
            );
          })}
        </aside>
        <div className="puzzleGrid">
          {PUZZLES.map((puzzle) => (
            <PuzzleCard key={puzzle.id} puzzle={puzzle} onClick={() => onPuzzle(puzzle.id)} />
          ))}
        </div>
      </div>
      <GlowButton variant="secondary" icon="back" className="backButton" onClick={onBack}>
        Back to Menu
      </GlowButton>
    </section>
  );
}
