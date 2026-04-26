import { ArrowLeft, Play, Settings } from 'lucide-react';
import { ReactNode } from 'react';

type GlowButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  icon?: 'play' | 'back' | 'settings';
  className?: string;
  disabled?: boolean;
};

export function GlowButton({
  children,
  onClick,
  variant = 'primary',
  icon,
  className = '',
  disabled = false,
}: GlowButtonProps) {
  const Icon = icon === 'back' ? ArrowLeft : icon === 'settings' ? Settings : icon === 'play' ? Play : null;

  return (
    <button className={`glowButton glowButton-${variant} ${className}`} onClick={onClick} disabled={disabled}>
      {Icon ? <Icon size={20} fill="currentColor" /> : null}
      <span>{children}</span>
    </button>
  );
}
