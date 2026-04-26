export type PuzzleDefinition = {
  id: number;
  title: string;
  stars: number;
  locked: boolean;
  category: 'Beginner' | 'Logic' | 'Advanced';
};

export const PUZZLES: PuzzleDefinition[] = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  title: `Level ${index + 1}`,
  stars: index < 6 ? Math.max(1, 3 - (index % 3)) : 0,
  locked: index > 5,
  category: index < 4 ? 'Beginner' : index < 7 ? 'Logic' : 'Advanced',
}));

export const PUZZLE_COLLECTIONS = [
  { label: 'Beginner', progress: '10 / 30', icon: 'sprout' },
  { label: 'Logic', progress: '8 / 30', icon: 'lightbulb' },
  { label: 'Advanced', progress: '2 / 30', icon: 'castle' },
  { label: 'All Puzzles', progress: '20 / 90', icon: 'grid' },
];
