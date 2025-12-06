import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-3">
      <ol className="flex items-center gap-2 text-sm">
        <li>
          <a href="#" className="flex items-center gap-1 text-gray-600 hover:text-red-600 transition-colors">
            <Home className="size-4" />
            <span>Home</span>
          </a>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <ChevronRight className="size-4 text-gray-400" />
            {item.href ? (
              <a href={item.href} className="text-gray-600 hover:text-red-600 transition-colors">
                {item.label}
              </a>
            ) : (
              <span className="text-gray-900" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
