import type { Language } from "./content";

/* ------------------------------------------------------------------
   SPECIAL MESSAGE / UJUMBE MAALUMU

   The large message beside the About text. Change the words here for the
   next occasion, for example Women's Day or Mother's Day. The short daily
   quotes on the opening video are in daily-quotes.ts.

   - label:     the occasion
   - text:      the message, without quotation marks
   - highlight: the last words of the message, shown in purple italics
------------------------------------------------------------------- */

export const SPECIAL_MESSAGE = {
  date: "2027-01-01",
  author: "Alice Florence Mazoko",
};

export const SPECIAL_MESSAGE_WORDS: Record<
  Language,
  { label: string; text: string; highlight: string }
> = {
  en: {
    label: "New Year message",
    text: "A new year does not promise a life without challenges, but it offers us an",
    highlight: "opportunity to see life differently.",
  },
  sw: {
    label: "Ujumbe wa Mwaka Mpya",
    text: "Mwaka mpya hauahidi maisha yasiyo na changamoto, lakini unatupa",
    highlight: "fursa ya kuyatazama maisha kwa namna tofauti.",
  },
};
