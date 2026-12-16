import type { HTMLAttributes, ReactNode } from "react";

export type SectionSurface = "hero" | "body" | "panel" | "closing";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  surface: SectionSurface;
  as?: "section" | "header" | "div" | "main";
  panelClassName?: string;
  children: ReactNode;
}

/**
 * Enforces the AVOZA bookend surface system via `data-surface`.
 * - "hero": dark top bookend (`var(--night)`)
 * - "body": continuous light body (`var(--paper)`)
 * - "panel": rounded dark panel (`var(--night)`) framed inside the light body
 * - "closing": dark bottom bookend (`var(--night)`)
 */
export function Section({
  surface,
  as = "section",
  className,
  panelClassName,
  children,
  ...rest
}: SectionProps) {
  const Tag = as;

  return (
    <Tag
      data-surface={surface}
      className={className}
      {...rest}
    >
      {surface === "panel" ? (
        <div
          className={
            panelClassName
              ? `section-panel-inner ${panelClassName}`
              : "section-panel-inner"
          }
        >
          {children}
        </div>
      ) : (
        children
      )}
    </Tag>
  );
}
