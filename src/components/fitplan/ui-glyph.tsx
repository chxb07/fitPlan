import type { HTMLAttributes, ReactElement } from "react";
import { cn } from "@/lib/utils";

export type UiGlyphName =
  | "arrow-down"
  | "arrow-left"
  | "arrow-right"
  | "arrow-up-right"
  | "check"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "chevron-up"
  | "circle"
  | "circle-check"
  | "close"
  | "ellipsis"
  | "grip"
  | "info"
  | "minus"
  | "moon"
  | "panel"
  | "pause"
  | "play"
  | "rotate"
  | "search"
  | "sun";

interface UiGlyphProps extends HTMLAttributes<HTMLSpanElement> {
  name: UiGlyphName;
}

export function UiGlyph({ name, className, ...props }: UiGlyphProps): ReactElement {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={cn("ui-glyph", `ui-glyph--${name}`, className)}
    />
  );
}
