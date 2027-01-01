"use client";

import { useRef, type ReactNode } from "react";
import { FEATURES } from "@/data/features";
import { useLanguage } from "./LanguageProvider";

interface FormDialogProps {
  buttonLabel: string;
  buttonClass?: string;
  /** id of the heading inside the form. */
  headingId: string;
  narrow?: boolean;
  children: ReactNode;
}

/** Button that opens a window. Form entries are kept if it is closed. */
export function FormDialog({
  buttonLabel,
  buttonClass = "btn btn-navy membership-open",
  headingId,
  narrow,
  children,
}: FormDialogProps) {
  const { language } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        className={buttonClass}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        {buttonLabel}
      </button>

      <dialog
        ref={dialogRef}
        className={`membership-dialog${narrow ? " is-narrow" : ""}`}
        aria-labelledby={headingId}
        onClick={(event) => {
          // Only the backdrop has the dialog itself as the click target.
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="membership-scroll">{children}</div>
        <button
          type="button"
          className="membership-close"
          aria-label={FEATURES[language].form.close}
          onClick={close}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
