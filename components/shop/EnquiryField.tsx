import type { ReactNode } from "react";
import { AlertIcon, CheckIcon, ChevronDownIcon } from "@/components/icons";

export type ControlProps = {
  id: string;
  "aria-describedby": string | undefined;
  "aria-invalid": true | undefined;
};

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  /** Specific message, shown under the field and tied to it with aria-describedby. */
  error?: string;
  /** Shows a check at the right edge (used for the email address once it reads as valid). */
  valid?: boolean;
  /** Draws the select chevron. */
  select?: boolean;
  className?: string;
  children: (control: ControlProps) => ReactNode;
};

/**
 * One form field (DESIGN.md 9.11): the visible label above, the control, an optional hint and a message slot.
 * The message slot is always in the document so the error can be announced and linked, never only a toast.
 */
export function EnquiryField({ id, label, hint, error, valid, select, className = "", children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = `${id}-error`;
  const describedBy = [hintId, error ? errorId : undefined].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="relative mt-2">
        {children({ id, "aria-describedby": describedBy, "aria-invalid": error ? true : undefined })}
        {select && <ChevronDownIcon size={20} className="pointer-events-none absolute right-4 top-3.5" />}
        {valid && !error && <CheckIcon size={16} className="pointer-events-none absolute right-4 top-4 text-success" />}
      </div>
      {hint && (
        <p id={hintId} className="type-small mt-2 text-muted">
          {hint}
        </p>
      )}
      <p id={errorId} className="type-small mt-2 flex items-start gap-2 text-error empty:hidden">
        {error && (
          <>
            <AlertIcon size={16} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </>
        )}
      </p>
    </div>
  );
}
