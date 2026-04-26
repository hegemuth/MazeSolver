# Pathfinder Maze Solver

A standalone browser-based educational puzzle game inspired by an interactive museum logic exhibit. Players guide a robot through JSON-driven tile mazes while obeying visible rules, constraints, and objectives.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:5173/`.

## Architecture

- `src/levels/challenges.ts` contains predefined level data using compact string grids and tile legends.
- `src/game/types.ts` defines the level, tile, rule, constraint, and player state contracts.
- `src/game/rules.ts` owns move validation and finish-objective checks.
- `src/game/engine.ts` applies accepted moves and tile effects.
- `src/game/scoring.ts` calculates completion, move, time, checkpoint, hint, invalid move, and optimal-path score effects.
- `src/game/pathfinding.ts` powers hints and is the starting point for PVC AI.
- `src/App.tsx` renders the browser game, keyboard/touch controls, panels, feedback, audio, timer, and local leaderboard.

## Implemented First Slice

- Tile-by-tile movement with arrows, WASD, and touch controls.
- Real-time blocked-move validation and kid-friendly feedback.
- JSON-style predefined levels.
- Obstacles, finish objective, checkpoints, ordered checkpoints, no retrace, move budget, timer, keys, locked paths, teleport tiles, one-way tiles, energy zones, forbidden sequences, required tile count support, crumble tiles, and move bonus tiles.
- Hint path, score calculation, animations, sound effects, completion screen, and local leaderboard storage.

## Planned Extensions

- Add the full 20-level challenge pack.
- Split Tutorial, Challenge, Ladder, Sandbox, PVP, and PVC into dedicated screens.
- Expand the solver into a full A* rule-state planner for PVC.
- Add a sandbox validator that rejects impossible rule/maze combinations before play starts.
