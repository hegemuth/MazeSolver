import { Bot, Compass } from 'lucide-react';

export function RobotHelper({ message }: { message: string }) {
  return (
    <aside className="robotHelper" aria-live="polite">
      <div className="robotMascot">
        <Compass size={24} />
        <Bot size={34} />
      </div>
      <p>{message}</p>
    </aside>
  );
}
