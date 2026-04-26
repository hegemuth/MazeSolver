import { Gem, Plus, Shield, Star } from 'lucide-react';

export function ExplorerRankCard() {
  return (
    <aside className="rankCard">
      <div className="rankBadge">
        <Shield size={42} fill="currentColor" />
        <span>P</span>
      </div>
      <div className="rankContent">
        <small>Explorer Rank</small>
        <strong>Pathfinder Novice</strong>
        <div className="xpBar">
          <span />
          <b>420 / 1,000 XP</b>
        </div>
        <div className="rankStats">
          <span>
            <Star size={18} fill="currentColor" /> 24
          </span>
          <span>
            <Gem size={18} fill="currentColor" /> 130
          </span>
          <button aria-label="Add gems">
            <Plus size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
