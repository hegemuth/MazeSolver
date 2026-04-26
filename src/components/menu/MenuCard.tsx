import { BookOpen, Bot, Trophy, Users, Puzzle, ArrowRight } from 'lucide-react';
import { ParchmentCard } from '../shared/ParchmentCard';
import { RuleColor } from '../../data/rules';

const icons = {
  rules: BookOpen,
  puzzles: Puzzle,
  challenge: Trophy,
  pvp: Users,
  pvc: Bot,
};

type MenuCardProps = {
  icon: keyof typeof icons;
  title: string;
  description: string;
  color: RuleColor | 'cyan';
  onClick: () => void;
};

export function MenuCard({ icon, title, description, color, onClick }: MenuCardProps) {
  const Icon = icons[icon];

  return (
    <ParchmentCard className="menuCard" color={color} onClick={onClick}>
      <span className={`roundIcon glow-${color}`}>
        <Icon size={44} fill="currentColor" />
      </span>
      <strong>{title}</strong>
      <p>{description}</p>
      <span className="enterButton">
        <ArrowRight size={20} />
      </span>
    </ParchmentCard>
  );
}
