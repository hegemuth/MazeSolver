import { ArrowRight, Flag, Star } from 'lucide-react';
import { RuleDefinition } from '../../data/rules';

export function RuleExplainer({ rule }: { rule: RuleDefinition }) {
  return (
    <section className="ruleExplainer">
      <h2>{rule.explainerTitle}</h2>
      <div className="explainerSteps">
        {rule.explainerSteps.map((step, index) => (
          <span className="explainerStep" key={step}>
            <b>{index === rule.explainerSteps.length - 1 ? <Star size={24} fill="currentColor" /> : index === 0 ? <ArrowRight size={24} /> : <Flag size={24} />}</b>
            <small>{step}</small>
          </span>
        ))}
      </div>
    </section>
  );
}
