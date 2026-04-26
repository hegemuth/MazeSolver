import { DIFFICULTIES } from '../../data/difficulties';
import { Breadcrumbs } from '../shared/Breadcrumbs';
import { GlowButton } from '../shared/GlowButton';
import { MazeThumbnail } from '../shared/MazeThumbnail';
import { DifficultyCard } from './DifficultyCard';

type PuzzleDifficultyScreenProps = {
  puzzleId: number;
  title?: string;
  subtitle?: string;
  onBack: () => void;
  onStart: (difficultyId: string) => void;
};

export function PuzzleDifficultyScreen({ puzzleId, title, subtitle, onBack, onStart }: PuzzleDifficultyScreenProps) {
  return (
    <section className="screenStack difficultyScreen">
      <Breadcrumbs items={[{ label: 'Puzzles', onClick: onBack }, { label: title ?? `Level ${puzzleId}` }]} />
      <div className="screenHeading">
        <h1 className="adventureTitle">{title ?? `Puzzle Level ${puzzleId}`}</h1>
        <p className="adventureSubtitle">{subtitle ?? 'Pick a difficulty and start solving.'}</p>
      </div>
      <div className="difficultyLayout">
        <aside className="previewPanel">
          <MazeThumbnail level={puzzleId} variant="large" marks="plain" />
          <div className="estimateGrid">
            <span>Est. Time <b>3-5 min</b></span>
            <span>Est. Turns <b>12-18</b></span>
          </div>
        </aside>
        <div className="difficultyRow">
          {DIFFICULTIES.map((difficulty) => (
            <DifficultyCard key={difficulty.id} difficulty={difficulty} onStart={() => onStart(difficulty.id)} />
          ))}
        </div>
      </div>
      <GlowButton variant="secondary" icon="back" className="backButton" onClick={onBack}>
        Back
      </GlowButton>
    </section>
  );
}
