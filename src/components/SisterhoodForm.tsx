"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "./LanguageProvider";

type ContactMethod = "phone" | "email";

interface FormValues {
  fullName: string;
  ageGroup: string;
  region: string;
  contactMethod: ContactMethod;
  contactValue: string;
  interest: string;
  website: string;
  eligibilityConsent: boolean;
  storageConsent: boolean;
}

type ErrorKey =
  | "fullName"
  | "ageGroup"
  | "region"
  | "contactValue"
  | "eligibilityConsent"
  | "storageConsent";

type ErrorType =
  | "fullName"
  | "ageGroup"
  | "region"
  | "contactValueRequired"
  | "contactValueEmail"
  | "contactValuePhone"
  | "eligibilityConsent"
  | "storageConsent";

const INITIAL_VALUES: FormValues = {
  fullName: "",
  ageGroup: "",
  region: "",
  contactMethod: "phone",
  contactValue: "",
  interest: "",
  website: "",
  eligibilityConsent: false,
  storageConsent: false,
};

const AGE_GROUP_VALUES = ["", "18–25", "26–40", "41–60", "61+"] as const;
const INTEREST_VALUES = [
  "",
  "sharing",
  "meditation",
  "friendship",
  "growth",
  "all",
] as const;

export function SisterhoodForm() {
  const { content } = useLanguage();
  const { form } = content.sisterhood;

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, ErrorType>>>(
    {}
  );
  const [status, setStatus] = useState<"idle" | "invalid" | "checked">("idle");

  const validate = (current: FormValues) => {
    const nextErrors: Partial<Record<ErrorKey, ErrorType>> = {};

    if (!current.fullName.trim()) {
      nextErrors.fullName = "fullName";
    }
    if (!current.ageGroup) {
      nextErrors.ageGroup = "ageGroup";
    }
    if (!current.region.trim()) {
      nextErrors.region = "region";
    }

    const trimmedContact = current.contactValue.trim();
    if (!trimmedContact) {
      nextErrors.contactValue = "contactValueRequired";
    } else if (current.contactMethod === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact)) {
        nextErrors.contactValue = "contactValueEmail";
      }
    } else {
      const digitsOnly = trimmedContact.replace(/[\s\-()+]/g, "");
      if (digitsOnly.length < 7 || !/^\d+$/.test(digitsOnly)) {
        nextErrors.contactValue = "contactValuePhone";
      }
    }

    if (!current.eligibilityConsent) {
      nextErrors.eligibilityConsent = "eligibilityConsent";
    }
    if (!current.storageConsent) {
      nextErrors.storageConsent = "storageConsent";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("invalid");
      return;
    }

    // Local preview only: intentionally does not send, store, or submit any data.
    setStatus("checked");
  };

  const updateField = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (status !== "idle") {
      setStatus("idle");
    }
    const errKey =
      field === "contactMethod" ? "contactValue" : (field as ErrorKey);
    if (errors[errKey]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[errKey];
        return copy;
      });
    }
  };

  return (
    <form
      className="membership-form"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="membership-form-heading"
    >
      <div className="form-header-row">
        <h4 id="membership-form-heading" className="form-heading">
          {form.heading}
        </h4>
        <span className="preview-tag">{form.localPreviewBadge}</span>
      </div>

      <p className="preview-notice" role="note">
        {form.localPreviewNotice}
      </p>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="sister-full-name">{form.fullNameLabel}</label>
          <input
            id="sister-full-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={values.fullName}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "err-full-name" : undefined}
            onChange={(e) => updateField("fullName", e.target.value)}
          />
          {errors.fullName && (
            <p id="err-full-name" className="field-error" role="alert">
              {form.validationErrors[errors.fullName]}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="sister-age">{form.ageGroupLabel}</label>
          <select
            id="sister-age"
            name="ageGroup"
            required
            value={values.ageGroup}
            aria-invalid={Boolean(errors.ageGroup)}
            aria-describedby={errors.ageGroup ? "err-age" : undefined}
            onChange={(e) => updateField("ageGroup", e.target.value)}
          >
            {AGE_GROUP_VALUES.map((val, idx) => (
              <option key={val || "placeholder"} value={val}>
                {form.ageGroupOptions[idx]}
              </option>
            ))}
          </select>
          {errors.ageGroup && (
            <p id="err-age" className="field-error" role="alert">
              {form.validationErrors[errors.ageGroup]}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="sister-region">{form.regionLabel}</label>
          <input
            id="sister-region"
            name="region"
            type="text"
            required
            autoComplete="address-level1"
            value={values.region}
            aria-invalid={Boolean(errors.region)}
            aria-describedby={errors.region ? "err-region" : undefined}
            onChange={(e) => updateField("region", e.target.value)}
          />
          {errors.region && (
            <p id="err-region" className="field-error" role="alert">
              {form.validationErrors[errors.region]}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="sister-contact-type">{form.contactMethodLabel}</label>
          <select
            id="sister-contact-type"
            name="contactMethod"
            value={values.contactMethod}
            onChange={(e) =>
              updateField("contactMethod", e.target.value as ContactMethod)
            }
          >
            <option value="phone">{form.contactMethodOptions[0]}</option>
            <option value="email">{form.contactMethodOptions[1]}</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="sister-contact-value">{form.contactValueLabel}</label>
          <input
            id="sister-contact-value"
            name="contactValue"
            type={values.contactMethod === "email" ? "email" : "tel"}
            required
            autoComplete={values.contactMethod === "email" ? "email" : "tel"}
            value={values.contactValue}
            aria-invalid={Boolean(errors.contactValue)}
            aria-describedby={
              errors.contactValue ? "err-contact-value" : undefined
            }
            onChange={(e) => updateField("contactValue", e.target.value)}
          />
          {errors.contactValue && (
            <p id="err-contact-value" className="field-error" role="alert">
              {form.validationErrors[errors.contactValue]}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="sister-interest">{form.interestLabel}</label>
          <select
            id="sister-interest"
            name="interest"
            value={values.interest}
            onChange={(e) => updateField("interest", e.target.value)}
          >
            {INTEREST_VALUES.map((val, idx) => (
              <option key={val || "placeholder"} value={val}>
                {form.interestOptions[idx]}
              </option>
            ))}
          </select>
        </div>

        <div className="sr-honeypot" aria-hidden="true">
          <label htmlFor="sister-website">{form.websiteLabel}</label>
          <input
            id="sister-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>
      </div>

      <div className="consent-group">
        <div><label className="checkbox-label">
          <input
            type="checkbox"
            required
            checked={values.eligibilityConsent}
            aria-invalid={Boolean(errors.eligibilityConsent)}
            aria-describedby={
              errors.eligibilityConsent ? "err-eligibility" : undefined
            }
            onChange={(e) =>
              updateField("eligibilityConsent", e.target.checked)
            }
          />
          <span>{form.eligibilityConsent}</span>
        </label>
        {errors.eligibilityConsent && (
          <p id="err-eligibility" className="field-error" role="alert">
            {form.validationErrors[errors.eligibilityConsent]}
          </p>
        )}</div>

        <div><label className="checkbox-label">
          <input
            type="checkbox"
            required
            checked={values.storageConsent}
            aria-invalid={Boolean(errors.storageConsent)}
            aria-describedby={
              errors.storageConsent ? "err-storage" : undefined
            }
            onChange={(e) => updateField("storageConsent", e.target.checked)}
          />
          <span>{form.storageConsent}</span>
        </label>
        {errors.storageConsent && (
          <p id="err-storage" className="field-error" role="alert">
            {form.validationErrors[errors.storageConsent]}
          </p>
        )}</div>
      </div>

      <div className="form-actions">
        <p className="privacy-note">{form.privacyNote}</p>
        <button type="submit" className="btn btn-navy">
          {form.submitLabel}
        </button>
      </div>

      <output
        className={`form-status${
          status === "invalid"
            ? " is-error"
            : status === "checked"
              ? " is-preview-ok"
              : ""
        }`}
        aria-live="polite"
      >
        {status === "invalid" ? form.validationSummaryError : null}
        {status === "checked" ? form.previewCheckedNotice : null}
      </output>
    </form>
  );
}
