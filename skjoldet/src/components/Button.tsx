import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
}

export default function Button({ href, children }: ButtonProps) {
  return (
    <Link
      href={href}
      className="inline-block rounded-lg bg-[var(--button)] px-3 py-2 text-sm font-bold text-[var(--section-dark)] transition-colors hover:bg-[var(--sage)] "
    >
      {children}
    </Link>
  );
}
