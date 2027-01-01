import { SITE_CONTENT } from "@/data/content";
import { LanguageProvider } from "@/components/LanguageProvider";
import { HomePage } from "@/components/HomePage";

export default function Page() {
  return (
    <LanguageProvider initialContent={SITE_CONTENT}>
      <HomePage />
    </LanguageProvider>
  );
}
