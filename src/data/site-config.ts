/* ------------------------------------------------------------------
   SETTINGS TO FILL IN BEFORE GOING LIVE
   Everything you may need to change later is in this file.
------------------------------------------------------------------- */

/**
 * 1. EMAIL FOR ALL FORMS (meditation programme, opinions, stories)
 *
 * Step 1: RECIPIENT_EMAIL is the WBL inbox.
 * Step 2: Go to https://web3forms.com and enter that SAME address. The access
 *         key is emailed to that inbox. Paste the key in FORM_ACCESS_KEY.
 *
 * The key decides which inbox receives the forms. It is made to be used in a
 * public website, so it is fine for it to be visible here.
 * Until the key is filled in, the forms open WhatsApp or the visitor's own
 * email with the answers already written, and the visitor presses send there.
 */
export const RECIPIENT_EMAIL = "womenbeyondlimits2021@gmail.com";
export const FORM_ACCESS_KEY = "";

/**
 * 2. WHATSAPP NUMBER (messages only, no calls). Change it here and it changes
 *    everywhere on the site. Write it with the country code.
 */
export const WHATSAPP_NUMBER = "+255 754 544 587";

/** Opens a WhatsApp chat with the message already written. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

/** 3. SOCIAL MEDIA LINKS. Replace the address between the quotes. */
export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/women_beyond_limits/",
  facebook: "https://facebook.com/Womenbeyondlimitstz",
  // PLACEHOLDER: replace with the WBL TikTok page.
  tiktok: "https://www.tiktok.com/",
};

/** 4. AGE GROUPS. Used in the form and on the page. */
export const AGE_GROUPS = ["18–29", "30–39", "40–60+"];

/** 5. WEBSITE ADDRESS. Used when the link is shared and by Google. */
export const SITE_URL = "https://women-beyond-limits.vercel.app";
