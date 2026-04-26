type MazeThumbnailProps = {
  level?: number;
  variant?: 'small' | 'wide' | 'large';
  marks?: 'stars' | 'checkpoints' | 'budget' | 'timer' | 'plain';
};

const patterns = [
  ['111111', '100001', '101101', '100101', '110001', '111111'],
  ['111111', '100101', '101101', '101001', '100011', '111111'],
  ['111111', '101001', '101101', '100101', '110001', '111111'],
  ['111111', '100011', '111001', '100101', '101001', '111111'],
  ['111111', '101001', '100101', '110101', '100001', '111111'],
];

export function MazeThumbnail({ level = 1, variant = 'small', marks = 'stars' }: MazeThumbnailProps) {
  const pattern = patterns[(level - 1) % patterns.length];

  return (
    <div className={`mazeThumb mazeThumb-${variant}`} aria-hidden="true">
      {pattern.map((row, rowIndex) =>
        [...row].map((cell, colIndex) => (
          <span
            className={cell === '1' ? 'mazeWall' : 'mazePath'}
            key={`${rowIndex}-${colIndex}`}
            style={{ gridColumn: colIndex + 1, gridRow: rowIndex + 1 }}
          />
        )),
      )}
      <span className="mazeMarker markerStart">S</span>
      <span className="mazeMarker markerGoal">G</span>
      {marks === 'checkpoints' ? <span className="mazeMarker markerMid">1</span> : null}
      {marks === 'budget' ? <span className="mazeMarker markerMid">!</span> : null}
      {marks === 'timer' ? <span className="mazeMarker markerMid">⌛</span> : null}
      {marks === 'stars' ? <span className="mazeMarker markerMid">★</span> : null}
    </div>
  );
}
