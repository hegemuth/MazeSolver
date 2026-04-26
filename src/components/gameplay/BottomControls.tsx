import { HelpCircle, RotateCcw, Undo2 } from 'lucide-react';

export function BottomControls({
  onUndo,
  onHint,
  onRestart,
  canUndo,
}: {
  onUndo: () => void;
  onHint: () => void;
  onRestart: () => void;
  canUndo: boolean;
}) {
  return (
    <div className="bottomControls">
      <button onClick={onUndo} disabled={!canUndo}>
        <Undo2 size={18} />
        Undo
      </button>
      <button onClick={onHint}>
        <HelpCircle size={18} />
        Hint
      </button>
      <button onClick={onRestart}>
        <RotateCcw size={18} />
        Restart
      </button>
    </div>
  );
}
