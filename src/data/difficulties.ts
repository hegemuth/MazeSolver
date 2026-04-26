export type DifficultyId = 'very-easy' | 'easy' | 'medium' | 'hard' | 'expert';

export type DifficultyDefinition = {
  id: DifficultyId;
  title: string;
  description: string;
  bestFor: string;
  stars: number;
  color: 'green' | 'cyan' | 'orange' | 'purple' | 'red';
  icon: 'sprout' | 'compass' | 'mountain' | 'crown' | 'laurel';
  estimate: {
    time: string;
    turns: string;
  };
};

export const DIFFICULTIES: DifficultyDefinition[] = [
  {
    id: 'very-easy',
    title: 'Very Easy',
    description: 'Simple paths with few turns.',
    bestFor: 'New explorers',
    stars: 1,
    color: 'green',
    icon: 'sprout',
    estimate: { time: '2-3 min', turns: '8-12' },
  },
  {
    id: 'easy',
    title: 'Easy',
    description: 'A few twists and basic choices.',
    bestFor: 'Learning players',
    stars: 2,
    color: 'cyan',
    icon: 'compass',
    estimate: { time: '3-5 min', turns: '12-18' },
  },
  {
    id: 'medium',
    title: 'Medium',
    description: 'More obstacles and trickier paths.',
    bestFor: 'Developing minds',
    stars: 3,
    color: 'orange',
    icon: 'mountain',
    estimate: { time: '5-7 min', turns: '18-26' },
  },
  {
    id: 'hard',
    title: 'Hard',
    description: 'Complex layouts with smart decisions.',
    bestFor: 'Experienced solvers',
    stars: 4,
    color: 'purple',
    icon: 'crown',
    estimate: { time: '7-10 min', turns: '26-34' },
  },
  {
    id: 'expert',
    title: 'Expert',
    description: 'For true explorers. Every move matters.',
    bestFor: 'Maze masters',
    stars: 5,
    color: 'red',
    icon: 'laurel',
    estimate: { time: '10-12 min', turns: '34-42' },
  },
];
