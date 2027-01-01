import { SITE_CONTENT } from "@/data/content";
import { LanguageProvider } from "@/components/LanguageProvider";
import { HomePage } from "@/components/HomePage";

// Date the site was built, in Tanzania. The browser then uses today's date.
const buildDate = new Date(Date.now() + 3 * 60 * 60 * 1000)
  .toISOString()
  .slice(0, 10);

export default function Page() {
  return (
    <LanguageProvider initialContent={SITE_CONTENT}>
      <HomePage buildDate={buildDate} />
    </LanguageProvider>
  );
}