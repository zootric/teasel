"use client";

import type { ReactNode } from "react";
import { Linkify } from "./linkify";

export type ButtonVariant = "primary" | "secondary" | "secondary-dark";

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  /** Kept for existing pages. Buttons are now always their natural width (the source's compact button); add `w-full` via className to stretch. */
  fit?: boolean;
  /** Present-tense label shown while loading. The button keeps the width of the longer of the two labels. */
  loadingLabel?: string;
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};

type ButtonProps =
  | (CommonProps & { href: string; external?: boolean; type?: never })
  | (CommonProps & { href?: undefined; external?: never; type?: "button" | "submit" });

/**
 * The source's compact button in Teasel colours: primary is a fired clay fill with an ink label, secondary is a
 * 1 px outline, secondary-dark is the same on walnut. Small uppercase label, 8 px radius, 44 px high, no icon.
 * Loading swaps the label to the present tense, sets aria-busy and sweeps a 2 px bar along the bottom
 * edge. Disabled sets aria-disabled and swallows clicks, so the button stays in the focus order.
 * With an href it renders a link that looks and behaves the same.
 */
export function Button(props: ButtonProps) {
  const { children, variant = "primary", className = "", loadingLabel, loading, disabled, onClick } = props;
  const inactive = Boolean(loading || disabled);
  const classes = `btn btn-${variant} ${className}`;
  const label =
    loadingLabel ? (
      <span className="grid">
        <span className={loading ? "invisible [grid-area:1/1]" : "[grid-area:1/1]"}>{children}</span>
        <span aria-hidden={!loading} className={loading ? "[grid-area:1/1]" : "invisible [grid-area:1/1]"}>
          {loadingLabel}
        </span>
      </span>
    ) : (
      children
    );
  const shared = {
    className: classes,
    "aria-busy": loading || undefined,
    "aria-disabled": inactive || undefined,
  };
  const guard = (event: React.MouseEvent) => {
    if (inactive) return event.preventDefault();
    onClick?.();
  };

  if (props.href !== undefined) {
    return (
      <Linkify href={props.href} external={props.external} {...shared} onClick={guard}>
        {label}
      </Linkify>
    );
  }
  return (
    <button type={props.type ?? "button"} {...shared} onClick={guard}>
      {label}
    </button>
  );
}
