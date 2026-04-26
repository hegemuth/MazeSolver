import { MenuCard } from './MenuCard';

type MainMenuProps = {
  onRules: () => void;
  onPuzzles: () => void;
  onChallenge: () => void;
  onPvp: () => void;
  onPvc: () => void;
};

export function MainMenu({ onRules, onPuzzles, onChallenge, onPvp, onPvc }: MainMenuProps) {
  return (
    <section className="screenStack mainMenu">
      <div className="screenHeading">
        <h1 className="adventureTitle">Choose Your Mode</h1>
        <p className="adventureSubtitle">Select how you want to explore Pathfinder Maze Solver.</p>
      </div>
      <div className="modeGrid modeGridTop">
        <MenuCard icon="rules" title="Rules" description="Learn the rules and master the basics." color="green" onClick={onRules} />
        <MenuCard icon="puzzles" title="Puzzles" description="Solve hand-crafted mazes and sharpen your mind." color="orange" onClick={onPuzzles} />
        <MenuCard icon="challenge" title="Difficulty Challenge" description="Test your skills across increasing difficulty levels." color="purple" onClick={onChallenge} />
      </div>
      <div className="modeGrid modeGridBottom">
        <MenuCard icon="pvp" title="PVP" description="Challenge real explorers in head-to-head battles." color="blue" onClick={onPvp} />
        <MenuCard icon="pvc" title="PVC" description="Play against our AI and improve your strategy." color="green" onClick={onPvc} />
      </div>
    </section>
  );
}
