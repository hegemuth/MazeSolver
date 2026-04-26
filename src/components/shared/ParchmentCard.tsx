import { ReactNode } from 'react';
import { RuleColor } from '../../data/rules';

type ParchmentCardProps = {
  children: ReactNode;
  color?: RuleColor | 'cyan' | 'red';
  className?: string;
  onClick?: () => void;
};

export function ParchmentCard({ children, color = 'green', className = '', onClick }: ParchmentCardProps) {
  const Component = onClick ? 'button' : 'div';

  return (
    <Component className={`parchmentCard glow-${color} ${className}`} onClick={onClick}>
      {children}
    </Component>
  );
}
