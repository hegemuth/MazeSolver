import { Play } from 'lucide-react';
import { RuleDefinition } from '../../data/rules';
import { Breadcrumbs } from '../shared/Breadcrumbs';
import { GlowButton } from '../shared/GlowButton';
import { MazeThumbnail } from '../shared/MazeThumbnail';
import { ParchmentCard } from '../shared/ParchmentCard';
import { RuleExplainer } from './RuleExplainer';

type RuleLevelScreenProps = {
  rule: RuleDefinition;
  onBack: () => void;
  onLevel: (level: number) => void;
};

const labels = ['Easy', 'Easy', 'Medium', 'Medium', 'Hard'];

export function RuleLevelScreen({ rule, onBack, onLevel }: RuleLevelScreenProps) {
  const marks = rule.id === 'checkpoints' ? 'checkpoints' : rule.id === 'move-budget' ? 'budget' : rule.id === 'time-limit' ? 'timer' : 'stars';

  return (
    <section className="screenStack">
      <Breadcrumbs items={[{ label: 'Rules', onClick: onBack }, { label: rule.title }]} />
      <div className="screenHeading">
        <h1 className="adventureTitle">{rule.title}</h1>
        <p className="adventureSubtitle">{rule.longDescription}</p>
      </div>
      <div className="levelCardRow">
        {[1, 2, 3, 4, 5].map((level) => (
          <ParchmentCard className="levelSelectCard" color={level === 3 ? 'blue' : level === 4 ? 'purple' : rule.color} key={level}>
            <span>Level</span>
            <strong>{level}</strong>
            <MazeThumbnail level={level} marks={marks} />
            {rule.id === 'move-budget' ? <em>{18 - level * 2} moves</em> : null}
            {rule.id === 'time-limit' ? <em>0{Math.max(0, 3 - level)}:{level === 1 ? '00' : level === 2 ? '30' : '45'}</em> : null}
            <small className={`difficultyPill difficulty-${labels[level - 1].toLowerCase()}`}>{labels[level - 1]}</small>
            <GlowButton icon="play" onClick={() => onLevel(level)}>
              Play
            </GlowButton>
          </ParchmentCard>
        ))}
      </div>
      <RuleExplainer rule={rule} />
      <GlowButton variant="secondary" icon="back" className="backButton" onClick={onBack}>
        Back to Rules
      </GlowButton>
    </section>
  );
}
