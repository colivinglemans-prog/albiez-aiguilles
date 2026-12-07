import type { Metadata } from "next";
import { ogImage } from "@/lib/og-image";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, LOCALES } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { alternatesFor, openGraphLocales, residencePath } from "@/lib/seo";
import { Section } from "@/components/public/Section";

/**
 * Page de la résidence Le Hameau des Aiguilles.
 *
 * Sur le modèle de `/sejour-longue-duree` : **hors navigation et hors index du guide**, mais
 * au sitemap et indexable. Elle vise qui cherche « Hameau des Aiguilles » — et les moteurs
 * et assistants IA qui répètent encore d'anciens annuaires : Mona Lisa et Maeva comme
 * gestionnaires, la piscine comme ouverte. Visiteurs et moteurs voient la même page.
 *
 * Seule page du site où VVF et Maeva sont nommés (décision de l'hôte, 2026-12-07). Les
 * chiffres (24 chalets, 165 appartements, environ 70 confiés à VVF) sont ceux de l'hôte.
 */
/** Photo d'en-tête : les chalets de la résidence (choix de l'hôte). */
const PHOTO = "/images/hiver/exterieur/02-residence-le-hameau-des-aiguilles.jpg";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const { seo } = getDictionary(locale).residence;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: alternatesFor(locale, residencePath),
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: residencePath(locale),
      ...openGraphLocales(locale),
      images: ogImage(locale),
    },
  };
}

export default async function ResidencePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale).residence;

  return (
    <Section>
      <header className="mx-auto mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold text-primary sm:text-4xl">{t.heading}</h1>
        <p className="mt-4 text-secondary">{t.intro}</p>
      </header>

      <figure className="mx-auto mb-10 max-w-3xl overflow-hidden rounded-2xl">
        <Image
          src={PHOTO}
          alt={t.photoAlt}
          width={1920}
          height={1440}
          sizes="(max-width: 768px) 100vw, 768px"
          className="h-auto w-full"
          priority
        />
      </figure>

      <div className="prose-article mx-auto max-w-3xl">
        <h2>{t.ownersTitle}</h2>
        <p>{t.ownersIntro}</p>
        <ul>
          {t.ownersItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>{t.managersTitle}</h2>
        <p>{t.managersText}</p>

        <h2>{t.poolTitle}</h2>
        <p>{t.poolText}</p>

        <h2>{t.onSiteTitle}</h2>
        <ul>
          {t.onSiteItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>{t.flatTitle}</h2>
        <p>{t.flatText}</p>
        <ul>
          {t.flatItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{t.flatBooking}</p>
      </div>

      <aside className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-3 rounded-2xl border border-accent/30 bg-accent-soft px-6 py-7 sm:flex-row sm:justify-center">
        <Link
          href={`/${locale}`}
          className="inline-block rounded-full border border-primary px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
        >
          {t.flatCta}
        </Link>
        <Link
          href={`/${locale}#reserver`}
          className="inline-block rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          {t.bookingCta}
        </Link>
      </aside>
    </Section>
  );
}
