import { ReactNode } from "react";

interface PageHeadingProps {
  title: string;
  highlightedText?: string;
  description?: string;
  children?: ReactNode;
}

export default function PageHeading({
  title,
  highlightedText,
  description,
  children,
}: PageHeadingProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
          {title}{" "}
          {highlightedText && (
            <span className="text-primary">{highlightedText}</span>
          )}
        </h1>

        {description && (
          <p className="text-sm text-slate-600 mt-1">{description}</p>
        )}
      </div>

      {children && <div className="shrink-0">{children}</div>}
    </div>
  );
}
