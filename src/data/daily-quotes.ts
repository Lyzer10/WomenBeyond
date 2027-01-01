/* ------------------------------------------------------------------
   DAILY QUOTES / NUKUU ZA SIKU

   To add a quote, copy one block from { to }, paste it under the line
   "ADD NEW QUOTES BELOW THIS LINE", and change the words. Keep quotes
   short so that they fit on the big video.

   - date:    year-month-day, for example "2027-01-02"
   - quote:   the words in English, without quotation marks
   - quoteSw: the words in Swahili
   - author:  who said it

   The website shows the newest quote whose date has arrived (Tanzania
   time). Quotes for the coming days can be added in advance, and each one
   appears on its own date. Visitors can look back with the small arrows.

   Quotes without a date are never shown first. They come after the dated
   ones when visitors look back.
------------------------------------------------------------------- */

export interface DailyQuoteEntry {
  date?: string;
  quote: string;
  quoteSw: string;
  author?: string;
}

export const DAILY_QUOTES: DailyQuoteEntry[] = [
  // ADD NEW QUOTES BELOW THIS LINE

  {
    date: "2027-01-01",
    quote: "An opportunity to see life differently.",
    quoteSw: "Fursa ya kuyatazama maisha kwa namna tofauti.",
    author: "Alice Florence Mazoko",
  },
  {
    quote: "Every small step matters, even when progress is difficult to see.",
    quoteSw: "Kila hatua ndogo ina maana, hata kama maendeleo hayaonekani kwa urahisi.",
  },
  {
    quote: "Being strong does not mean carrying everything alone.",
    quoteSw: "Kuwa imara hakumaanishi kubeba kila kitu peke yako.",
  },
  {
    quote: "You are allowed to begin again, even if you are not yet where you hoped to be.",
    quoteSw: "Una haki ya kuanza upya, hata kama bado hujafika ulipotamani kufika.",
  },
];
