import Container from "@/components/layout/Container";
import type { Locale } from "@/i18n/locales";

export default function Footer({ locale }: Readonly<{ locale: Locale }>) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-river py-6 text-[0.9375rem] text-white/80">
      <Container className="flex flex-wrap justify-between gap-x-8 gap-y-1">
        <p>© {year} Jakub Owczarek</p>
        <p>
          {locale === "pl"
            ? "Full-stack Developer (.NET), Polska"
            : "Full-stack Developer (.NET), Poland"}
        </p>
      </Container>
    </footer>
  );
}
