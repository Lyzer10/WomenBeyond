"use client";

import { useRef } from "react";
import { useLanguage } from "./LanguageProvider";
import { SisterhoodForm } from "./SisterhoodForm";

const CLOSE_LABEL = { en: "Close", sw: "Funga" };

/** Button that opens the membership form. Entries are kept if it is closed. */
export function MembershipDialog() {
  const { content, language } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="btn btn-navy membership-open"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        {content.hero.secondaryCta}
      </button>

      <dialog
        ref={dialogRef}
        className="membership-dialog"
        aria-labelledby="membership-form-heading"
        onClick={(event) => {
          // Only the backdrop has the dialog itself as the click target.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="membership-scroll">
          <SisterhoodForm />
        </div>
        <button
          type="button"
          className="membership-close"
          aria-label={CLOSE_LABEL[language]}
          onClick={() => dialogRef.current?.close()}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </dialog>
    </>
  );
}