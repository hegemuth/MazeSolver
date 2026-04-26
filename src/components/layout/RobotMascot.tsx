import { Bot } from 'lucide-react';

type RobotMascotProps = {
  message?: string;
  compact?: boolean;
};

export function RobotMascot({ message = 'Welcome back, Explorer! What adventure will you choose today?', compact }: RobotMascotProps) {
  return (
    <aside className={`robotMascot ${compact ? 'robotMascot-compact' : ''}`}>
      <div className="speechBubble">{message}</div>
      <div className="robotBody">
        <div className="robotHat" />
        <div className="robotHead">
          <Bot size={38} />
          <span className="robotEyes">⌣ ⌣</span>
        </div>
        <div className="robotSuit">
          <span>P</span>
        </div>
      </div>
    </aside>
  );
}
