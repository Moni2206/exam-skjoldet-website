import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[var(--heading)]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="text-[var(--text-color)] transition-colors hover:text-[var(--sage)]"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className="font-medium text-[var(--heading)]"
                >
                  {item.label}
                </span>
              )}

              {!isLast && (
                <ChevronRight
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--text-color)]"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
