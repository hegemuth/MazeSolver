export type Direction = 'up' | 'down' | 'left' | 'right';

export type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Expert' | 'Master';

export type TileKind =
  | 'floor'
  | 'wall'
  | 'start'
  | 'finish'
  | 'checkpoint'
  | 'key'
  | 'locked'
  | 'teleport'
  | 'oneWay'
  | 'energy'
  | 'bonus'
  | 'crumble';

export type Position = {
  row: number;
  col: number;
};

export type Tile = {
  kind: TileKind;
  id?: string;
  targetId?: string;
  direction?: Direction;
  requiredKey?: string;
  energyCost?: number;
  bonusMoves?: number;
  reusable?: boolean;
};

export type RuleConfig = {
  noRetrace?: boolean;
  checkpointMode?: 'none' | 'some' | 'all' | 'ordered';
  requiredCheckpointIds?: string[];
  forbiddenSequences?: Direction[][];
  requiredTileCount?: number;
};

export type ConstraintConfig = {
  maxMoves?: number;
  timeLimitSeconds?: number;
  hintsEnabled?: boolean;
  ruleVisibility?: 'full' | 'limited' | 'hidden';
};

export type LevelConfig = {
  id: string;
  title: string;
  mode: 'Tutorial' | 'Challenges' | 'Difficulty Ladder' | 'Sandbox' | 'PVP' | 'PVC';
  difficulty: Difficulty;
  grid: string[];
  legend: Record<string, Tile>;
  rules: RuleConfig;
  constraints: ConstraintConfig;
  optimalMoves?: number;
};

export type FeedbackTone = 'info' | 'blocked' | 'success' | 'warning';

export type Feedback = {
  text: string;
  tone: FeedbackTone;
};

export type MoveResult = {
  accepted: boolean;
  feedback: Feedback;
  completed?: boolean;
  failed?: boolean;
};

export type GameStatus = 'playing' | 'won' | 'failed';

export type PlayerState = {
  position: Position;
  history: Position[];
  directions: Direction[];
  visitedCheckpointIds: string[];
  keys: string[];
  usedBonusTileKeys: string[];
  crumbledTileKeys: string[];
  movesUsed: number;
  invalidMoves: number;
  hintsUsed: number;
  energy: number;
  status: GameStatus;
  feedback: Feedback;
  startedAt: number;
  endedAt?: number;
};

export type TileType = 'wall' | 'floor' | 'start' | 'finish' | 'checkpoint' | 'star';

export type MazeTile =
  | { type: 'wall' }
  | { type: 'floor' }
  | { type: 'start' }
  | { type: 'finish' }
  | { type: 'checkpoint'; checkpointId: string }
  | { type: 'star'; starId: string };

export type ActiveRules = {
  cannotRetraceSteps: boolean;
  mustVisitAllCheckpoints: boolean;
  moveBudget?: number;
  timeLimitSeconds?: number;
};

export type MazeLevel = {
  id: string;
  name: string;
  rows: number;
  cols: number;
  grid: MazeTile[][];
  rules: ActiveRules;
};

export type MuseumGameState = {
  playerPosition: Position;
  path: Position[];
  visitedTiles: Set<string>;
  collectedStars: Set<string>;
  visitedCheckpoints: Set<string>;
  movesUsed: number;
  timeRemaining: number;
  isComplete: boolean;
  failureReason?: string;
  feedback: string;
};
