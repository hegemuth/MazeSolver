export function MuseumBanner({ side = 'left' }: { side?: 'left' | 'right' }) {
  return (
    <aside className={`hangingBanner hangingBanner-${side}`}>
      <span className="bannerIcon">{side === 'left' ? '✦' : '◆'}</span>
      <strong>{side === 'left' ? 'EXPLORE THINK SOLVE' : 'EVERY MAZE HAS A SOLUTION'}</strong>
    </aside>
  );
}
