import { AnimatedSection, Button } from "@/components/ui";
import { CONTACT_EMAIL, CONTACT_HREF } from "@/constants";
import { translate } from "@/utils";
import type { Language } from "@/types/i18n";

export default function CTASection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--gradient-surface)" }}
      />

      <AnimatedSection className="section-container relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-h1 text-foreground">{t("cta.title")}</h2>
          <p className="mt-4 text-lg text-foreground-secondary">
            {t("cta.description")}
          </p>

          <div className="mt-8 flex justify-center">
            <Button href={CONTACT_HREF} size="lg">
              {t("cta.button")}
            </Button>
          </div>

          <p className="mt-6 text-small text-foreground-muted">
            {t("cta.emailLabel")}{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-mono text-primary underline underline-offset-4 transition-colors hover:text-primary-light"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </AnimatedSection>
    </section>
  );
}
