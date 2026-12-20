import { Download } from "lucide-react";
import Skyline from "@/components/hero/Skyline";
import Container from "@/components/layout/Container";
import { contact } from "@/data/contact";
import type { Locale } from "@/i18n/locales";
import { getMessages } from "@/i18n/messages";
import { getCvHref } from "@/lib/site";
import CopyEmail from "./CopyEmail";

const t = {
  title: { pl: "Kontakt", en: "Contact" },
  subtitle: {
    pl: "Masz projekt lub pytanie? Napisz do mnie.",
    en: "Have a project or question? Reach out.",
  },
};

export default function ContactSection({
  locale,
}: Readonly<{ locale: Locale }>) {
  const cvHref = getCvHref(locale);
  const [user, domain] = contact.email.split("@");

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t-4 border-coal bg-sky pb-[16.25rem] pt-20 text-white lg:pb-[21.25rem] lg:pt-28"
    >
      <div aria-hidden="true" className="halftone absolute inset-0 -z-20" />
      <Skyline className="absolute inset-x-0 bottom-0 -z-10 h-[13.75rem] w-full lg:h-[18.75rem]" />
      <Container>
        <h2 className="display text-5xl sm:text-6xl lg:text-7xl">
          {t.title[locale]}
        </h2>
        <p className="caption mt-5">{t.subtitle[locale]}</p>

        <a
          href={`mailto:${contact.email}`}
          className="display mt-8 block w-fit text-[clamp(1.75rem,5.2vw,4.5rem)] underline decoration-orange decoration-4 underline-offset-8 hover:text-orange"
        >
          {user}
          <wbr />@{domain}
        </a>

        <div className="mt-10 flex flex-wrap gap-3">
          <CopyEmail email={contact.email} locale={locale} />
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-sky"
          >
            LinkedIn
          </a>
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-sky"
          >
            GitHub
          </a>
          {cvHref && (
            <a href={cvHref} download className="btn-sky">
              <Download className="h-5 w-5" />
              {getMessages(locale).hero.ctaCv}
            </a>
          )}
        </div>
      </Container>
    </section>
  );
}
