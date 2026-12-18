import type { ElementType, ReactNode } from "react";

/**
 * Layout wrapper. Only the page's hero uses `enter`: one short fade-and-rise on
 * load with a small stagger (unslop: at most one entrance per screen). Every
 * other block renders still; nothing animates on scroll. Under reduced motion
 * the entrance is a plain fade (app/globals.css).
 */
export function Reveal({
  as: Tag = "div",
  delay = 0,
  enter = false,
  className = "",
  children,
}: {
  as?: ElementType;
  delay?: number;
  enter?: boolean;
  className?: string;
  children: ReactNode;
}) {
  if (!enter) return <Tag className={className || undefined}>{children}</Tag>;
  return (
    <Tag className={`enter ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
