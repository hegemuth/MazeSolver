import { ChevronRight, Home } from 'lucide-react';

export type BreadcrumbItem = {
  label: string;
  onClick?: () => void;
};

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Home size={18} fill="currentColor" />
      {items.map((item) => (
        <span className="breadcrumbItem" key={item.label}>
          <ChevronRight size={16} />
          <button onClick={item.onClick}>{item.label}</button>
        </span>
      ))}
    </nav>
  );
}
