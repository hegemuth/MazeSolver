import { Container, Graphics } from 'pixi.js';
import { MazeLevel } from '../../game/types';
import { pixiPalette } from './pixiAssets';

export type MazeRenderMetrics = {
  width: number;
  height: number;
  tileSize: number;
  offsetX: number;
  offsetY: number;
};

export const getTileCenter = (metrics: MazeRenderMetrics, row: number, col: number) => ({
  x: metrics.offsetX + col * metrics.tileSize + metrics.tileSize / 2,
  y: metrics.offsetY + row * metrics.tileSize + metrics.tileSize / 2,
});

export const createMetrics = (level: MazeLevel, width: number, height: number): MazeRenderMetrics => {
  const padding = Math.max(20, Math.min(width, height) * 0.055);
  const tileSize = Math.floor(Math.min((width - padding * 2) / level.cols, (height - padding * 2) / level.rows));
  const boardWidth = tileSize * level.cols;
  const boardHeight = tileSize * level.rows;

  return {
    width: boardWidth,
    height: boardHeight,
    tileSize,
    offsetX: (width - boardWidth) / 2,
    offsetY: (height - boardHeight) / 2,
  };
};

export const drawBoardFrame = (layer: Container, metrics: MazeRenderMetrics) => {
  const frame = new Graphics();
  const framePad = Math.max(10, metrics.tileSize * 0.34);

  frame.roundRect(
    metrics.offsetX - framePad,
    metrics.offsetY - framePad,
    metrics.width + framePad * 2,
    metrics.height + framePad * 2,
    framePad,
  );
  frame.fill({ color: pixiPalette.frameDark, alpha: 1 });
  frame.stroke({ color: pixiPalette.frame, width: Math.max(5, metrics.tileSize * 0.16), alpha: 0.92 });
  layer.addChild(frame);

  const innerGlow = new Graphics();
  innerGlow.roundRect(
    metrics.offsetX - framePad / 2,
    metrics.offsetY - framePad / 2,
    metrics.width + framePad,
    metrics.height + framePad,
    framePad * 0.7,
  );
  innerGlow.stroke({ color: pixiPalette.gold, width: 2, alpha: 0.45 });
  layer.addChild(innerGlow);
};

export const drawTiles = (layer: Container, level: MazeLevel, metrics: MazeRenderMetrics) => {
  for (let row = 0; row < level.rows; row += 1) {
    for (let col = 0; col < level.cols; col += 1) {
      const tile = level.grid[row][col];
      const x = metrics.offsetX + col * metrics.tileSize;
      const y = metrics.offsetY + row * metrics.tileSize;
      const inset = Math.max(1, metrics.tileSize * 0.045);
      const cell = new Graphics();

      cell.roundRect(x + inset, y + inset, metrics.tileSize - inset * 2, metrics.tileSize - inset * 2, 5);
      cell.fill({
        color: (row + col) % 2 === 0 ? pixiPalette.tile : pixiPalette.tileAlt,
        alpha: tile.type === 'wall' ? 0.85 : 1,
      });
      cell.stroke({ color: 0x395169, width: 1, alpha: 0.3 });
      layer.addChild(cell);

      if (tile.type === 'wall') {
        const wall = new Graphics();
        wall.roundRect(x + inset, y + inset, metrics.tileSize - inset * 2, metrics.tileSize - inset * 2, 4);
        wall.fill({ color: pixiPalette.wall, alpha: 1 });
        wall.stroke({ color: pixiPalette.wallTop, width: Math.max(1, metrics.tileSize * 0.06), alpha: 0.85 });
        wall.moveTo(x + inset * 2, y + metrics.tileSize * 0.22);
        wall.lineTo(x + metrics.tileSize - inset * 2, y + metrics.tileSize * 0.22);
        wall.stroke({ color: pixiPalette.frame, width: 1, alpha: 0.22 });
        layer.addChild(wall);
      }
    }
  }
};
