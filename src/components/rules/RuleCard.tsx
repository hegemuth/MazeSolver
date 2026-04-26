import { CircleSlash, Footprints, Hourglass, MapPinned } from 'lucide-react';
import { RuleDefinition } from '../../data/rules';
import { ParchmentCard } from '../shared/ParchmentCard';

const icons = {
  footprints: CircleSlash,
  checkpoint: MapPinned,
  moves: Footprints,
  timer: Hourglass,
};

export function RuleCard({ rule, onClick }: { rule: RuleDefinition; onClick: () => void }) {
  const Icon = icons[rule.icon];

  return (
    <ParchmentCard className="galleryRuleCard" color={rule.color} onClick={onClick}>
      <span className={`roundIcon glow-${rule.color}`}>
        <Icon size={46} />
      </span>
      <strong>{rule.title}</strong>
      <p>{rule.shortDescription}</p>
    </ParchmentCard>
  );
}
