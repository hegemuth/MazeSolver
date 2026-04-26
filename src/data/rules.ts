export type RuleColor = 'green' | 'purple' | 'orange' | 'blue';

export type RuleDefinition = {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  helperTip: string;
  explainerTitle: string;
  explainerSteps: string[];
  icon: 'footprints' | 'checkpoint' | 'moves' | 'timer';
  color: RuleColor;
};

export const RULES: RuleDefinition[] = [
  {
    id: 'cannot-retrace',
    title: 'Cannot Retrace Steps',
    shortDescription: 'You cannot step on the same tile twice.',
    longDescription: 'You cannot step on the same tile twice while solving the maze.',
    helperTip: "Plan carefully! You can't step on the same tile twice.",
    explainerTitle: 'How No Retrace Works',
    explainerSteps: ['Start', 'Visit each tile only once', 'Avoid used tiles', 'Goal'],
    icon: 'footprints',
    color: 'green',
  },
  {
    id: 'checkpoints',
    title: 'Must Visit All Checkpoints',
    shortDescription: 'Pass through every checkpoint before reaching the goal.',
    longDescription: 'Pass through every checkpoint before reaching the goal.',
    helperTip: 'Collect every checkpoint before you head for the goal.',
    explainerTitle: 'How Checkpoints Work',
    explainerSteps: ['Start', 'Find each checkpoint', 'Check them all off', 'Goal'],
    icon: 'checkpoint',
    color: 'purple',
  },
  {
    id: 'move-budget',
    title: 'Move Budget',
    shortDescription: 'Finish the maze before you run out of moves.',
    longDescription: 'Reach the goal before you run out of moves.',
    helperTip: 'Count every move! Short paths matter.',
    explainerTitle: 'How Move Budgets Work',
    explainerSteps: ['Start', 'Each step uses 1 move', 'Stay within the budget', 'Goal'],
    icon: 'moves',
    color: 'orange',
  },
  {
    id: 'time-limit',
    title: 'Time Limit',
    shortDescription: 'Reach the goal before the timer ends.',
    longDescription: 'Reach the goal before the timer runs out.',
    helperTip: 'Stay calm and move quickly!',
    explainerTitle: 'How Time Limits Work',
    explainerSteps: ['Start', 'The timer begins', 'Finish before time runs out', 'Goal'],
    icon: 'timer',
    color: 'blue',
  },
];

export const getRule = (ruleId: string) => RULES.find((rule) => rule.id === ruleId) ?? RULES[0];
