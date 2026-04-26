import { ReactNode } from 'react';
import { ExplorerRankCard } from './ExplorerRankCard';
import { MuseumBanner } from './MuseumBanner';
import { RobotMascot } from './RobotMascot';
import { TopNav } from './TopNav';

type AppShellProps = {
  children: ReactNode;
  onHome: () => void;
  onTutorial: () => void;
  robotMessage?: string;
  showRobot?: boolean;
};

export function AppShell({ children, onHome, onTutorial, robotMessage, showRobot = true }: AppShellProps) {
  return (
    <main className="museumAppShell">
      <div className="museumBackdrop" />
      <TopNav onHome={onHome} onTutorial={onTutorial} />
      <ExplorerRankCard />
      <MuseumBanner side="left" />
      <MuseumBanner side="right" />
      {showRobot ? <RobotMascot message={robotMessage} /> : null}
      <section className="museumContent">{children}</section>
      <div className="utilityDock" aria-label="Utility actions">
        <button>Settings</button>
        <button>Inventory</button>
        <button>Quests</button>
        <button>Inbox</button>
      </div>
    </main>
  );
}
