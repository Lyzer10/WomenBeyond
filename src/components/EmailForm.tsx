"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { FEATURES } from "@/data/features";
import {
  FORM_ACCESS_KEY,
  RECIPIENT_EMAIL,
  WHATSAPP_NUMBER,
  whatsappLink,
} from "@/data/site-config";
import { useLanguage } from "./LanguageProvider";
import { SocialIcon } from "./SocialLinks";

export type FormErrors = Record<string, string>;
type Status = "idle" | "invalid" | "sending" | "sent" | "failed" | "notReady";

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const isPhone = (value: string) =>
  /^\+?\d{7,15}$/.test(value.replace(/[\s\-()]/g, ""));
export const isContact = (value: string) => isEmail(value) || isPhone(value);

/** Trimmed text of a form field. */
export const text = (data: FormData, name: string) =>
  String(data.get(name) ?? "").trim();

/** Very long links can fail, so a long answer is pasted by the visitor. */
const MAX_LINK_TEXT = 1800;
const PASTE_HERE = "...";

/** The answers as one message. Long answers are left for pasting if asked. */
const asMessage = (
  subject: string,
  answers: Record<string, string>,
  leaveLong: boolean
) =>
  `${subject}\n\n` +
  Object.entries(answers)
    .map(([label, value]) =>
      `${label}: ${leaveLong && value.length > 150 ? PASTE_HERE : value}`
    )
    .join("\n");

/** Sends the answers to the inbox set in site-config.ts. Throws on failure. */
async function sendToInbox(
  subject: string,
  answers: Record<string, string>,
  contact: string,
  isBot: boolean
) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: FORM_ACCESS_KEY,
      subject,
      botcheck: isBot,
      ...(isEmail(contact) ? { replyto: contact } : {}),
      ...answers,
    }),
    signal: AbortSignal.timeout(20000),
  });
  const result = await response.json();
  if (!response.ok || result.success !== true) throw new Error("Not sent");
}

interface EmailFormProps {
  headingId: string;
  heading: string;
  intro: string;
  privacy: string;
  submitLabel: string;
  successTitle: string;
  successBody: string;
  /** Subject line of the email that WBL receives. */
  subject: string;
  /** Returns a message for each field that needs attention. */
  validate: (data: FormData) => FormErrors;
  /** Label and answer pairs for the email. */
  answers: (data: FormData) => Record<string, string>;
  children: (errors: FormErrors) => ReactNode;
}

/** Shared form: checks the fields, sends them by email, shows the result. */
export function EmailForm(props: EmailFormProps) {
  const { language } = useLanguage();
  const labels = FEATURES[language].form;
  const successRef = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [errorLanguage, setErrorLanguage] = useState(language);
  const [status, setStatus] = useState<Status>("idle");
  const [written, setWritten] = useState({ message: "", fits: true });
  const statusRef = useRef<HTMLDivElement>(null);

  // Messages belong to the language they were written in.
  if (errorLanguage !== language) {
    setErrorLanguage(language);
    setErrors({});
    if (status === "invalid") setStatus("idle");
  }

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
    if (status === "notReady" || status === "failed") {
      statusRef.current?.scrollIntoView({ block: "nearest" });
    }
  }, [status]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = props.validate(data);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus("invalid");
      const first = Array.from(form.elements).find(
        (element) => (element.getAttribute("name") ?? "") in found
      );
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    const answers = props.answers(data);
    const whole = asMessage(props.subject, answers, false);
    const fits = encodeURIComponent(whole).length <= MAX_LINK_TEXT;
    setWritten({
      message: fits ? whole : asMessage(props.subject, answers, true),
      fits,
    });
    if (!FORM_ACCESS_KEY) {
      setStatus("notReady");
      return;
    }

    setStatus("sending");
    try {
      await sendToInbox(
        props.subject,
        answers,
        text(data, "contact"),
        text(data, "website") !== ""
      );
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="form-success">
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="23" />
          <path d="M15 24.500l6.500 6.500L34 18" />
        </svg>
        <h2 id={props.headingId} ref={successRef} tabIndex={-1}>
          {props.successTitle}
        </h2>
        <p>{props.successBody}</p>
        <button
          type="button"
          className="btn btn-navy"
          onClick={(event) => {
            event.currentTarget.closest("dialog")?.close();
            setStatus("idle"); // A new message can be written next time.
          }}
        >
          {labels.close}
        </button>
      </div>
    );
  }

  const mailHref =
    `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(props.subject)}` +
    `&body=${encodeURIComponent(written.message.replace(/\r?\n/g, "\r\n"))}`;

  return (
    <form
      className="membership-form"
      onSubmit={handleSubmit}
      onInput={(event) => {
        const { name } = event.target as HTMLInputElement;
        setErrors((current) =>
          Object.fromEntries(
            Object.entries(current).filter(([field]) => field !== name)
          )
        );
        if (status !== "sending") setStatus("idle");
      }}
      noValidate
      aria-labelledby={props.headingId}
    >
      <h2 id={props.headingId} className="form-heading">
        {props.heading}
      </h2>
      <p className="form-intro">{props.intro}</p>

      {props.children(errors)}

      {/* Hidden from people. Only automated spam fills this in. */}
      <div className="sr-honeypot" aria-hidden="true">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-actions">
        <p className="privacy-note">{props.privacy}</p>
        <button
          type="submit"
          className="btn btn-navy"
          aria-disabled={status === "sending"}
        >
          {status === "sending" ? labels.sending : props.submitLabel}
        </button>
      </div>

      <div
        ref={statusRef}
        role="status"
        className={`form-status${
          ["invalid", "failed"].includes(status) ? " is-error" : ""
        }`}
      >
        {status === "invalid" && labels.check}
        {(status === "failed" || status === "notReady") && (
          <>
            <p>{labels[status]}</p>
            {!written.fits && <p>{labels.copyFirst}</p>}
            <div className="send-choices">
              <a
                className="btn btn-navy"
                href={whatsappLink(written.message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon name="whatsapp" />
                {labels.byWhatsapp}
              </a>
              <a className="send-email" href={mailHref}>
                {labels.byEmail}
              </a>
            </div>
            <p className="send-details">
              WhatsApp {WHATSAPP_NUMBER} · {RECIPIENT_EMAIL}
            </p>
          </>
        )}
      </div>
    </form>
  );
}

interface FieldProps {
  id: string;
  name: string;
  label: string;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  /** Turns the field into a list. Each option is [value, label]. */
  options?: [string, string][];
  /** Turns the field into a large text box with this many lines. */
  rows?: number;
  wide?: boolean;
}

export function Field(props: FieldProps) {
  const { id, label, error, options, rows, wide, ...rest } = props;
  const control = {
    ...rest,
    id,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  };

  return (
    <div className={`form-field${wide ? " is-wide" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select {...control}>
          {options.map(([value, optionLabel]) => (
            <option key={value} value={value}>
              {optionLabel}
            </option>
          ))}
        </select>
      ) : rows ? (
        <textarea {...control} rows={rows} />
      ) : (
        <input {...control} type="text" />
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

interface CheckProps {
  id: string;
  name: string;
  label: string;
  error?: string;
  required?: boolean;
}

export function Check({ id, name, label, error, required }: CheckProps) {
  return (
    <div>
      <label className="checkbox-label">
        <input
          id={id}
          name={name}
          type="checkbox"
          value="yes"
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <span>{label}</span>
      </label>
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
