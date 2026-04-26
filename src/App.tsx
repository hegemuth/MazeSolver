import { useState } from 'react';
import { GameScreen } from './components/gameplay/GameScreen';
import { AppShell } from './components/layout/AppShell';
import { LandingPage } from './components/menu/LandingPage';
import { MainMenu } from './components/menu/MainMenu';
import { DifficultyChallengeModal } from './components/modes/DifficultyChallengeModal';
import { PvcSetupScreen } from './components/modes/PvcSetupScreen';
import { PvpSetupScreen } from './components/modes/PvpSetupScreen';
import { TutorialScreen } from './components/modes/TutorialScreen';
import { PuzzleDifficultyScreen } from './components/puzzles/PuzzleDifficultyScreen';
import { PuzzleGallery } from './components/puzzles/PuzzleGallery';
import { RuleLevelScreen } from './components/rules/RuleLevelScreen';
import { RulesGallery } from './components/rules/RulesGallery';
import { getRule } from './data/rules';

type Screen =
  | { name: 'landing' }
  | { name: 'menu'; challengeOpen?: boolean }
  | { name: 'rules' }
  | { name: 'rule-levels'; ruleId: string }
  | { name: 'rule-difficulty'; ruleId: string; level: number }
  | { name: 'puzzles' }
  | { name: 'puzzle-difficulty'; puzzleId: number }
  | { name: 'tutorial' }
  | { name: 'pvp' }
  | { name: 'pvc' }
  | { name: 'play' };

export default function App() {
  const [screen, setScreen] = useState<Screen>(() =>
    window.location.pathname.startsWith('/play') ? { name: 'play' } : { name: 'landing' },
  );

  const goHome = () => {
    window.history.replaceState(null, '', '/');
    setScreen({ name: 'landing' });
  };
  const goMenu = () => {
    window.history.replaceState(null, '', '/');
    setScreen({ name: 'menu' });
  };
  const goPlay = () => {
    window.history.replaceState(null, '', '/play');
    setScreen({ name: 'play' });
  };

  if (screen.name === 'play') {
    return <GameScreen />;
  }

  const robotMessage =
    screen.name === 'rules'
      ? 'Each rule changes how you solve the maze. Read carefully and plan your path!'
      : screen.name === 'rule-levels'
        ? getRule(screen.ruleId).helperTip
        : screen.name === 'puzzles'
          ? 'Great choice! Pick a puzzle to start your journey.'
          : 'Welcome back, Explorer! What adventure will you choose today?';

  return (
    <AppShell onHome={goHome} onTutorial={() => setScreen({ name: 'tutorial' })} robotMessage={robotMessage}>
      {screen.name === 'landing' ? (
        <LandingPage onStart={goMenu} onTutorial={() => setScreen({ name: 'tutorial' })} />
      ) : null}

      {screen.name === 'menu' ? (
        <>
          <MainMenu
            onRules={() => setScreen({ name: 'rules' })}
            onPuzzles={() => setScreen({ name: 'puzzles' })}
            onChallenge={() => setScreen({ name: 'menu', challengeOpen: true })}
            onPvp={() => setScreen({ name: 'pvp' })}
            onPvc={() => setScreen({ name: 'pvc' })}
          />
          {screen.challengeOpen ? <DifficultyChallengeModal onStart={goPlay} onBack={goMenu} /> : null}
        </>
      ) : null}

      {screen.name === 'rules' ? (
        <RulesGallery onBack={goMenu} onRule={(ruleId) => setScreen({ name: 'rule-levels', ruleId })} />
      ) : null}

      {screen.name === 'rule-levels' ? (
        <RuleLevelScreen
          rule={getRule(screen.ruleId)}
          onBack={() => setScreen({ name: 'rules' })}
          onLevel={(level) => setScreen({ name: 'rule-difficulty', ruleId: screen.ruleId, level })}
        />
      ) : null}

      {screen.name === 'rule-difficulty' ? (
        <PuzzleDifficultyScreen
          puzzleId={screen.level}
          title="Choose Difficulty"
          subtitle={`Select a challenge level for ${getRule(screen.ruleId).title} - Level ${screen.level}.`}
          onBack={() => setScreen({ name: 'rule-levels', ruleId: screen.ruleId })}
          onStart={goPlay}
        />
      ) : null}

      {screen.name === 'puzzles' ? (
        <PuzzleGallery onBack={goMenu} onPuzzle={(puzzleId) => setScreen({ name: 'puzzle-difficulty', puzzleId })} />
      ) : null}

      {screen.name === 'puzzle-difficulty' ? (
        <PuzzleDifficultyScreen puzzleId={screen.puzzleId} onBack={() => setScreen({ name: 'puzzles' })} onStart={goPlay} />
      ) : null}

      {screen.name === 'tutorial' ? <TutorialScreen onDemo={goPlay} onBack={goMenu} /> : null}
      {screen.name === 'pvp' ? <PvpSetupScreen onBack={goMenu} onStart={goPlay} /> : null}
      {screen.name === 'pvc' ? <PvcSetupScreen onBack={goMenu} onStart={goPlay} /> : null}
    </AppShell>
  );
}
