import { Container, Graphics } from 'pixi.js';
import { MazeLevel, MuseumGameState } from '../../game/types';
import { drawMarkersAndCollectibles, drawPlayer } from './drawEntities';
import { drawPath } from './drawPath';
import { createMetrics, drawBoardFrame, drawTiles } from './drawTiles';
import { pixiPalette } from './pixiAssets';

export const drawMaze = (stage: Container, level: MazeLevel, state: MuseumGameState, width: number, height: number) => {
  stage.removeChildren();

  const background = new Graphics();
  background.rect(0, 0, width, height);
  background.fill({ color: pixiPalette.void, alpha: 0 });
  stage.addChild(background);

  const metrics = createMetrics(level, width, height);
  const frameLayer = new Container();
  const tileLayer = new Container();
  const entityLayer = new Container();
  const pathLayer = new Container();
  const playerLayer = new Container();

  drawBoardFrame(frameLayer, metrics);
  drawTiles(tileLayer, level, metrics);
  drawMarkersAndCollectibles(entityLayer, level, state, metrics);
  drawPath(pathLayer, state.path, metrics);
  drawPlayer(playerLayer, state, metrics);

  stage.addChild(frameLayer, tileLayer, entityLayer, pathLayer, playerLayer);
};
