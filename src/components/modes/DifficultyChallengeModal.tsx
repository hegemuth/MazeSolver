import { Heart, Star, TrendingUp, Trophy } from 'lucide-react';
import { GlowButton } from '../shared/GlowButton';

type DifficultyChallengeModalProps = {
  onStart: () => void;
  onBack: () => void;
};

export function DifficultyChallengeModal({ onStart, onBack }: DifficultyChallengeModalProps) {
  return (
    <div className="challengeOverlay" role="dialog" aria-modal="true">
      <section className="challengeModal">
        <div className="modalCompass">✦</div>
        <div>
          <h1 className="adventureTitle">Difficulty Challenge</h1>
          <p>Face a series of mazes that increase in difficulty as you progress.</p>
          <div className="challengePoints">
            <span>
              <Heart size={28} fill="currentColor" /> 1 Life per maze
            </span>
            <span>
              <Star size={28} fill="currentColor" /> Earn bonus stars
            </span>
            <span>
              <TrendingUp size={28} /> Climb the challenge ladder
            </span>
          </div>
          <div className="modalActions">
            <GlowButton icon="play" onClick={onStart}>
              Start Challenge
            </GlowButton>
            <GlowButton variant="secondary" icon="back" onClick={onBack}>
              Back
            </GlowButton>
          </div>
        </div>
        <div className="trophyRobot">
          <Trophy size={130} fill="currentColor" />
          <span>AI</span>
        </div>
      </section>
    </div>
  );
}
