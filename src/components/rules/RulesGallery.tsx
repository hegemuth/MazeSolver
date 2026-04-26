import { RULES } from '../../data/rules';
import { Breadcrumbs } from '../shared/Breadcrumbs';
import { GlowButton } from '../shared/GlowButton';
import { RuleCard } from './RuleCard';

type RulesGalleryProps = {
  onBack: () => void;
  onRule: (ruleId: string) => void;
};

export function RulesGallery({ onBack, onRule }: RulesGalleryProps) {
  return (
    <section className="screenStack">
      <Breadcrumbs items={[{ label: 'Rules' }]} />
      <div className="screenHeading">
        <h1 className="adventureTitle">Rules Gallery</h1>
        <p className="adventureSubtitle">Learn the special rules that shape each maze.</p>
      </div>
      <div className="rulesLayout">
        <div className="rulesGrid">
          {RULES.map((rule) => (
            <RuleCard key={rule.id} rule={rule} onClick={() => onRule(rule.id)} />
          ))}
        </div>
        <aside className="aboutPanel">
          <h2>About Rules</h2>
          <p>Each maze can include one of these four rule types. Understand the rule and plan carefully to solve the maze.</p>
        </aside>
      </div>
      <GlowButton variant="secondary" icon="back" className="backButton" onClick={onBack}>
        Back to Menu
      </GlowButton>
    </section>
  );
}
