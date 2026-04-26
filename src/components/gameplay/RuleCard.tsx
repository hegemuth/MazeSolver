import { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';

export function RuleCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="ruleCard">
      <div className="ruleBadge">
        <Icon size={30} />
      </div>
      <div>
        <h2>{title}</h2>
        <p>{children}</p>
      </div>
    </article>
  );
}
