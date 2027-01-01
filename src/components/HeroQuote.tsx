"use client";

import { useState, useSyncExternalStore } from "react";
import { DAILY_QUOTES } from "@/data/daily-quotes";
import { FEATURES } from "@/data/features";
import { useLanguage } from "./LanguageProvider";

type PartOfDay = keyof typeof FEATURES.en.greetings;

const noUpdates = () => () => {};

/** Today's date in Tanzania as year-month-day. */
const todayInTanzania = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Dar_es_Salaam",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

const partOfDay = (): PartOfDay => {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 12) return "morning";
  return hour >= 12 && hour < 16 ? "afternoon" : "evening";
};

/** Quotes whose date has arrived, newest first, then the ones without a date. */
function quotesUpTo(today: string) {
  const dated = DAILY_QUOTES.filter((entry) => entry.date && entry.date <= today);
  dated.sort((a, b) => b.date!.localeCompare(a.date!));
  return [...dated, ...DAILY_QUOTES.filter((entry) => !entry.date)];
}

export const formatDate = (date: string, language: string) =>
  new Intl.DateTimeFormat(language === "sw" ? "sw-TZ" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

/** Greeting and daily quote on the hero. The quote writes itself once. */
export function HeroQuote({ buildDate }: { buildDate: string }) {
  const { language } = useLanguage();
  const labels = FEATURES[language];
  const [written, setWritten] = useState(false);
  const [position, setPosition] = useState(0);

  // The page is prepared in advance, so the browser checks the day and time.
  const today = useSyncExternalStore(noUpdates, todayInTanzania, () => buildDate);
  const time = useSyncExternalStore<PartOfDay>(
    noUpdates,
    partOfDay,
    () => "welcome"
  );

  const quotes = quotesUpTo(today);
  const entry = quotes[position];
  const line = `“${language === "sw" ? entry.quoteSw : entry.quote}”`;
  const words = line.split(" ").map((word, index, all) => ({
    word,
    start: all.slice(0, index).reduce((sum, item) => sum + item.length + 1, 0),
  }));

  const browse = (step: number) => {
    setWritten(true); // Only the first quote writes itself.
    setPosition(position + step);
  };

  return (
    <div className="hero-quote">
      <p className="hero-greeting">
        <strong>{labels.greetings[time]}</strong> {labels.greetingLine}
      </p>
      <p className={`written-quote${written ? " is-written" : ""}`} aria-live="polite">
        <span className="visually-hidden">{line}</span>
        <span aria-hidden="true">
          {words.map(({ word, start }) => (
            <span key={start}>
              <span className="written-word">
                {[...word].map((letter, index) => (
                  <span
                    key={index}
                    className="written-letter"
                    style={{ animationDelay: `${900 + (start + index) * 60}ms` }}
                    onAnimationEnd={
                      start + index === line.length - 1
                        ? () => setWritten(true)
                        : undefined
                    }
                  >
                    {letter}
                  </span>
                ))}
              </span>{" "}
            </span>
          ))}
        </span>
      </p>
      <div className="quote-source">
        <p>
          {entry.author ?? labels.quotes.label}
          {entry.date && (
            <time dateTime={entry.date}>{formatDate(entry.date, language)}</time>
          )}
        </p>
        <button
          type="button"
          aria-label={labels.quotes.newer}
          title={labels.quotes.newer}
          disabled={position === 0}
          onClick={() => browse(-1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14.500 6l-6 6 6 6" />
          </svg>
        </button>
        <button
          type="button"
          aria-label={labels.quotes.older}
          title={labels.quotes.older}
          disabled={position === quotes.length - 1}
          onClick={() => browse(1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9.500 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
