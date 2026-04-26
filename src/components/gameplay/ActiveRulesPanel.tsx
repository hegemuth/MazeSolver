import { Clock, Footprints, RouteOff, Sparkle } from 'lucide-react';
import { MazeLevel } from '../../game/types';
import { RuleCard } from './RuleCard';

export function ActiveRulesPanel({ level }: { level: MazeLevel }) {
  return (
    <aside className="rulesPanel" aria-label="active rules">
      {level.rules.cannotRetraceSteps ? (
        <RuleCard icon={RouteOff} title="Cannot Retrace Steps">
          You cannot step on the same tile twice.
        </RuleCard>
      ) : null}
      {level.rules.mustVisitAllCheckpoints ? (
        <RuleCard icon={Sparkle} title="Must Visit All Checkpoints">
          Activate every checkpoint before reaching the goal.
        </RuleCard>
      ) : null}
      {level.rules.moveBudget ? (
        <RuleCard icon={Footprints} title="Move Budget">
          Solve the route within {level.rules.moveBudget} moves.
        </RuleCard>
      ) : null}
      {level.rules.timeLimitSeconds ? (
        <RuleCard icon={Clock} title="Time Limit">
          Solve before the exhibit timer runs out.
        </RuleCard>
      ) : null}
    </aside>
  );
}
