import { Container, Graphics, Text, TextStyle } from 'pixi.js';
import { MazeLevel, MuseumGameState } from '../../game/types';
import { getTileCenter, MazeRenderMetrics } from './drawTiles';
import { pixiPalette } from './pixiAssets';

const labelStyle = new TextStyle({
  fill: '#ffeaa8',
  fontFamily: 'Inter, Arial, sans-serif',
  fontSize: 14,
  fontWeight: '900',
  letterSpacing: 0,
});

const drawStarShape = (graphics: Graphics, x: number, y: number, outer: number, inner: number) => {
  for (let point = 0; point < 10; point += 1) {
    const radius = point % 2 === 0 ? outer : inner;
    const angle = Math.PI / 5 * point - Math.PI / 2;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (point === 0) {
      graphics.moveTo(px, py);
    } else {
      graphics.lineTo(px, py);
    }
  }
  graphics.closePath();
};

export const drawMarkersAndCollectibles = (
  layer: Container,
  level: MazeLevel,
  state: MuseumGameState,
  metrics: MazeRenderMetrics,
) => {
  for (let row = 0; row < level.rows; row += 1) {
    for (let col = 0; col < level.cols; col += 1) {
      const tile = level.grid[row][col];
      const center = getTileCenter(metrics, row, col);
      const radius = metrics.tileSize * 0.28;

      if (tile.type === 'start' || tile.type === 'finish') {
        const marker = new Graphics();
        marker.circle(center.x, center.y, radius);
        marker.fill({ color: tile.type === 'start' ? pixiPalette.green : pixiPalette.gold, alpha: 0.92 });
        marker.stroke({ color: 0xffffff, width: 2, alpha: 0.82 });
        marker.circle(center.x, center.y, radius * 1.6);
        marker.stroke({ color: tile.type === 'start' ? pixiPalette.green : pixiPalette.gold, width: 3, alpha: 0.34 });
        layer.addChild(marker);

        const text = new Text({
          text: tile.type === 'start' ? 'START' : 'GOAL',
          style: labelStyle,
        });
        text.anchor.set(0.5);
        text.x = center.x;
        text.y = center.y - metrics.tileSize * 0.58;
        layer.addChild(text);
      }

      if (tile.type === 'checkpoint') {
        const checkpoint = new Graphics();
        checkpoint.circle(center.x, center.y, radius * 0.95);
        checkpoint.fill({
          color: state.visitedCheckpoints.has(tile.checkpointId) ? pixiPalette.cyan : pixiPalette.purple,
          alpha: 0.9,
        });
        checkpoint.stroke({ color: 0xffffff, width: 2, alpha: 0.65 });
        drawStarShape(checkpoint, center.x, center.y, radius * 0.75, radius * 0.3);
        checkpoint.fill({ color: 0xffffff, alpha: 0.9 });
        layer.addChild(checkpoint);
      }

      if (tile.type === 'star' && !state.collectedStars.has(tile.starId)) {
        const star = new Graphics();
        star.circle(center.x, center.y, radius * 1.15);
        star.fill({ color: tile.starId.includes('violet') ? pixiPalette.purple : pixiPalette.orange, alpha: 0.28 });
        drawStarShape(star, center.x, center.y, radius * 0.92, radius * 0.38);
        star.fill({ color: pixiPalette.gold, alpha: 0.96 });
        star.stroke({ color: 0xffffff, width: 1.5, alpha: 0.74 });
        layer.addChild(star);
      }
    }
  }
};

export const drawPlayer = (layer: Container, state: MuseumGameState, metrics: MazeRenderMetrics) => {
  const center = getTileCenter(metrics, state.playerPosition.row, state.playerPosition.col);
  const robot = new Graphics();
  const bodyWidth = metrics.tileSize * 0.55;
  const bodyHeight = metrics.tileSize * 0.64;

  robot.roundRect(center.x - bodyWidth / 2, center.y - bodyHeight / 2, bodyWidth, bodyHeight, metrics.tileSize * 0.16);
  robot.fill({ color: 0xf7d28b, alpha: 1 });
  robot.stroke({ color: 0x4d2d1c, width: 2, alpha: 1 });
  robot.roundRect(center.x - bodyWidth * 0.32, center.y - bodyHeight * 0.24, bodyWidth * 0.64, bodyHeight * 0.32, 8);
  robot.fill({ color: 0x102838, alpha: 1 });
  robot.circle(center.x - bodyWidth * 0.15, center.y - bodyHeight * 0.08, metrics.tileSize * 0.035);
  robot.circle(center.x + bodyWidth * 0.15, center.y - bodyHeight * 0.08, metrics.tileSize * 0.035);
  robot.fill({ color: pixiPalette.cyanSoft, alpha: 1 });
  robot.circle(center.x, center.y + bodyHeight * 0.18, metrics.tileSize * 0.08);
  robot.fill({ color: pixiPalette.robotBlue, alpha: 1 });
  robot.circle(center.x, center.y, metrics.tileSize * 0.62);
  robot.stroke({ color: pixiPalette.cyan, width: 4, alpha: 0.18 });

  layer.addChild(robot);
};
