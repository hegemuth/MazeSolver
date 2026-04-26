import { Container, Graphics } from 'pixi.js';
import { Position } from '../../game/types';
import { getTileCenter, MazeRenderMetrics } from './drawTiles';
import { pixiPalette } from './pixiAssets';

export const drawPath = (layer: Container, path: Position[], metrics: MazeRenderMetrics) => {
  if (path.length < 2) {
    return;
  }

  const glow = new Graphics();
  const line = new Graphics();
  const start = getTileCenter(metrics, path[0].row, path[0].col);

  glow.moveTo(start.x, start.y);
  line.moveTo(start.x, start.y);

  path.slice(1).forEach((position) => {
    const point = getTileCenter(metrics, position.row, position.col);
    glow.lineTo(point.x, point.y);
    line.lineTo(point.x, point.y);
  });

  glow.stroke({ color: pixiPalette.cyan, width: metrics.tileSize * 0.36, alpha: 0.18, cap: 'round', join: 'round' });
  line.stroke({ color: pixiPalette.cyanSoft, width: metrics.tileSize * 0.13, alpha: 1, cap: 'round', join: 'round' });
  layer.addChild(glow, line);
};
