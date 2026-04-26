import { useEffect, useRef } from 'react';
import { Application } from 'pixi.js';
import { MazeLevel, MuseumGameState } from '../../game/types';
import { drawMaze } from '../../render/pixi/drawMaze';

type MazePixiRendererProps = {
  level: MazeLevel;
  state: MuseumGameState;
};

export function MazePixiRenderer({ level, state }: MazePixiRendererProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const appRef = useRef<Application | null>(null);

  useEffect(() => {
    let disposed = false;
    const host = hostRef.current;

    if (!host) {
      return undefined;
    }

    const app = new Application();
    appRef.current = app;

    void app.init({
      antialias: true,
      autoDensity: true,
      backgroundAlpha: 0,
      resolution: window.devicePixelRatio || 1,
      resizeTo: host,
    }).then(() => {
      if (disposed) {
        app.destroy(true);
        return;
      }

      host.appendChild(app.canvas);
      app.canvas.className = 'mazeCanvas';
      drawMaze(app.stage, level, state, host.clientWidth, host.clientHeight);
    });

    return () => {
      disposed = true;
      appRef.current = null;
      app.destroy(true);
    };
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    const app = appRef.current;

    if (!host || !app) {
      return undefined;
    }

    const redraw = () => {
      drawMaze(app.stage, level, state, host.clientWidth, host.clientHeight);
    };
    const observer = new ResizeObserver(redraw);
    observer.observe(host);
    redraw();

    return () => observer.disconnect();
  }, [level, state]);

  return <div className="mazePixiHost" ref={hostRef} aria-label="PixiJS rendered maze board" />;
}
