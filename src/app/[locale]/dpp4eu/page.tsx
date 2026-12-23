import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { tx, fmtEur } from "@/lib/locale";
import {
  dpp4eu2027 as conf, dppPillars, dppThemes, dppKeyDates, dppDays, dppAudience, dppPartnerGroups,
  dppLogos, dppProjects2026, dppCommittee, dppEditions, dppPhotos2025, dppPhotos2026,
} from "@/content/dpp4eu";
import { EcosystemDiagram } from "./EcosystemDiagram";

// Page-local copy (EN/FR). All styling is scoped to this page through Tailwind utilities: no global CSS or JS changes.
const L = {
  en: {
    metaTitle: "DPP4EU 2027 – European Conference on Digital Product Passports",
    metaDesc: "DPP4EU 2027, 10–11 June 2027 at the Albert Borschette Conference Centre, Brussels. Connecting European research, industry and policymakers to accelerate the development and implementation of Digital Product Passports.",
    subnav: [["about", "About"], ["themes", "Themes"], ["call", "Call for contributions"], ["programme", "Programme"], ["register", "Registration"], ["venue", "Practical information"], ["editions", "Previous editions"]],
    eyebrow: "Third edition · a DigiPass:Europe conference series",
    subtitle: "European Conference on Digital Product Passports",
    lead: "Connecting European research, industry and policymakers to accelerate the development and implementation of Digital Product Passports.",
    ctaExplore: "Explore the Conference", ctaCall: "Call for contributions", ctaEditions: "Previous Editions",
    twoDays: "two full days", ccab: "Albert Borschette Conference Centre", ccabShort: "CCAB, Brussels", third: "3rd edition", after: "after Brussels 2025 and 2026",
    aboutEyebrow: "About the conference", aboutTitle: "Shaping the European Digital Product Passport Ecosystem",
    aboutText: "DPP4EU is a forum for experts working on every aspect of Digital Product Passports. It brings publicly funded collaborative projects together with institutions, industry and standardisation bodies to discuss open questions on technical implementation, IT infrastructures, digital manufacturing, safe-and-sustainable-by-design and digital business models.",
    aboutNote: "DPP4EU 2027 continues the conferences held in Brussels in 2025 and 2026.",
    plenaryAlt: "DPP4EU plenary session in Brussels, with the DPP4EU logo on screen in the foreground",
    themesEyebrow: "Key thematic areas", themesTitle: "Eight areas that structure the programme",
    callEyebrow: "Call for contributions", callTitle: "Present your project's results at DPP4EU 2027",
    callText: "Researchers, EU and national projects, industry and standardisation bodies are invited to submit a one-page abstract on any of the conference themes.",
    oral: "Oral presentation", poster: "Poster", formatNote: "Format details are published with the call for abstracts.",
    submit: "Submit an abstract", keyDates: "Key dates",
    progEyebrow: "Programme and invited speakers", progTitle: "Programme announced after the selection of contributions",
    dayNote: "Detailed sessions published with the programme.", speakers: "Invited speakers", speakersNote: "Keynote and invited speakers will be announced here.",
    audEyebrow: "Who should attend?", audTitle: "Everyone who will build, regulate or use product passports",
    commEyebrow: "European community and partnerships", commTitle: "Built with Europe's research, standardisation and innovation projects",
    commNote: "Names as credited on the DPP4EU websites.",
    projTitle: "Projects in the DPP4EU 2026 programme",
    projNote: "research, innovation and industry initiatives that presented or co-organised sessions in 2026, as listed in the conference programme.",
    committee: "Organising committee",
    regEyebrow: "Registration", regTitle: "Attend in person or online", members: "DigiPass:Europe members", nonMembers: "Non-members", online: "Online participation",
    regText: "In-person fee for the two conference days, 10–11 June 2027; online participation is free. Registration opens 15 May 2027 through the DigiPass:Europe platform.",
    becomeMember: "Become a member",
    partEyebrow: "Sponsorship and partnership", partTitle: "Support Europe's DPP conference",
    partText: "Opportunities for organisations, projects and initiatives to co-organise a session or satellite meeting, or to sponsor.", contactOrg: "Contact the organisers",
    venueEyebrow: "Practical information", venueNote: "Access, accommodation and live-stream details will be published here.",
    edEyebrow: "Conference editions", edTitle: "Previous editions", viewArchive: "View on digipassforum.eu",
    pics2025: "DPP4EU 2025 in pictures", pics2025Note: "16–18 June 2025, Brussels",
    pics2026: "DPP4EU 2026 in pictures", pics2026Note: "1–3 June 2026, Brussels",
    liveTag: "Second edition · video", liveTitle: "Watch the DPP4EU 2026 sessions", liveText: "Full livestream recording of the conference, published on YouTube.", liveCta: "Watch on YouTube",
    liveAlt: "Still from the DPP4EU 2026 livestream",
    finalTitle: "Be part of Europe's Digital Product Passport community.",
    finalText: "Follow future DPP4EU editions, contribute to the programme and connect with the projects shaping the European DPP ecosystem.",
    contact: "Contact",
  },
  fr: {
    metaTitle: "DPP4EU 2027 – Conférence européenne sur les passeports numériques de produits",
    metaDesc: "DPP4EU 2027, 10–11 juin 2027 au Centre de conférences Albert Borschette, Bruxelles. Relier la recherche, l’industrie et les décideurs européens pour accélérer le développement et la mise en œuvre des passeports numériques de produits.",
    subnav: [["about", "À propos"], ["themes", "Thèmes"], ["call", "Appel à contributions"], ["programme", "Programme"], ["register", "Inscription"], ["venue", "Informations pratiques"], ["editions", "Éditions précédentes"]],
    eyebrow: "Troisième édition · une série de conférences DigiPass:Europe",
    subtitle: "Conférence européenne sur les passeports numériques de produits",
    lead: "Relier la recherche, l’industrie et les décideurs européens pour accélérer le développement et la mise en œuvre des passeports numériques de produits.",
    ctaExplore: "Découvrir la conférence", ctaCall: "Appel à contributions", ctaEditions: "Éditions précédentes",
    twoDays: "deux journées complètes", ccab: "Centre de conférences Albert Borschette", ccabShort: "CCAB, Bruxelles", third: "3e édition", after: "après Bruxelles 2025 et 2026",
    aboutEyebrow: "À propos de la conférence", aboutTitle: "Façonner l’écosystème européen du passeport numérique de produit",
    aboutText: "DPP4EU est un forum pour les experts de tous les aspects des passeports numériques de produits. Elle réunit des projets collaboratifs financés par des fonds publics, des institutions, l’industrie et les organismes de normalisation autour des questions ouvertes de mise en œuvre technique, d’infrastructures informatiques, de fabrication numérique, de conception sûre et durable et de modèles économiques numériques.",
    aboutNote: "DPP4EU 2027 prolonge les conférences tenues à Bruxelles en 2025 et 2026.",
    plenaryAlt: "Séance plénière de DPP4EU à Bruxelles, avec le logo DPP4EU à l’écran au premier plan",
    themesEyebrow: "Thématiques clés", themesTitle: "Huit thématiques qui structurent le programme",
    callEyebrow: "Appel à contributions", callTitle: "Présentez les résultats de votre projet à DPP4EU 2027",
    callText: "Chercheurs, projets européens et nationaux, industriels et organismes de normalisation sont invités à soumettre un résumé d’une page sur l’un des thèmes de la conférence.",
    oral: "Présentation orale", poster: "Poster", formatNote: "Les modalités sont publiées avec l’appel à résumés.",
    submit: "Soumettre un résumé", keyDates: "Dates clés",
    progEyebrow: "Programme et intervenants invités", progTitle: "Programme annoncé après la sélection des contributions",
    dayNote: "Le détail des sessions sera publié avec le programme.", speakers: "Intervenants invités", speakersNote: "Les conférenciers principaux et intervenants invités seront annoncés ici.",
    audEyebrow: "Qui devrait participer ?", audTitle: "Tous ceux qui construiront, réglementeront ou utiliseront les passeports produits",
    commEyebrow: "Communauté et partenariats européens", commTitle: "Construite avec les projets européens de recherche, de normalisation et d’innovation",
    commNote: "Noms tels que mentionnés sur les sites DPP4EU.",
    projTitle: "Projets du programme DPP4EU 2026",
    projNote: "initiatives de recherche, d’innovation et industrielles ayant présenté ou co-organisé des sessions en 2026, selon le programme de la conférence.",
    committee: "Comité d’organisation",
    regEyebrow: "Inscription", regTitle: "Participer sur place ou en ligne", members: "Membres DigiPass:Europe", nonMembers: "Non-membres", online: "Participation en ligne",
    regText: "Tarif sur place pour les deux journées, 10–11 juin 2027 ; la participation en ligne est gratuite. Inscriptions ouvertes le 15 mai 2027 via la plateforme DigiPass:Europe.",
    becomeMember: "Devenir membre",
    partEyebrow: "Parrainage et partenariat", partTitle: "Soutenir la conférence européenne sur le DPP",
    partText: "Possibilités pour les organisations, projets et initiatives de co-organiser une session ou une réunion satellite, ou de parrainer l’événement.", contactOrg: "Contacter les organisateurs",
    venueEyebrow: "Informations pratiques", venueNote: "Les informations d’accès, d’hébergement et de diffusion en direct seront publiées ici.",
    edEyebrow: "Éditions de la conférence", edTitle: "Éditions précédentes", viewArchive: "Voir sur digipassforum.eu",
    pics2025: "DPP4EU 2025 en images", pics2025Note: "16–18 juin 2025, Bruxelles",
    pics2026: "DPP4EU 2026 en images", pics2026Note: "1er–3 juin 2026, Bruxelles",
    liveTag: "Deuxième édition · vidéo", liveTitle: "Revoir les sessions de DPP4EU 2026", liveText: "Enregistrement complet de la diffusion en direct, publié sur YouTube.", liveCta: "Regarder sur YouTube",
    liveAlt: "Image de la diffusion en direct de DPP4EU 2026",
    finalTitle: "Rejoignez la communauté européenne du passeport numérique de produit.",
    finalText: "Suivez les prochaines éditions de DPP4EU, contribuez au programme et échangez avec les projets qui façonnent l’écosystème européen du DPP.",
    contact: "Contact",
  },
};

const copy = (locale: string) => (locale === "fr" ? L.fr : L.en);

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = copy(locale);
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDesc,
    alternates: { languages: { en: "/en/dpp4eu", fr: "/fr/dpp4eu" } },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDesc,
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      images: [{ url: "/dpp4eu/2026/plenary.jpg", width: 1400, height: 1050, alt: c.plenaryAlt }],
    },
  };
}

const Eyebrow = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <p className={`text-[15px] font-semibold ${dark ? "text-[#7fdcef]" : "text-[#176c47]"}`}>{children}</p>
);
const H2 = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <h2 className={`mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-[#071a3d]"}`}>{children}</h2>
);
const Chip = ({ children }: { children: React.ReactNode }) => (
  <li className="rounded-full border border-[#cdd5e3] bg-white px-3 py-1.5 text-sm text-[#071a3d]">{children}</li>
);
const Gallery = ({ photos, locale }: { photos: { src: string; alt: { en: string; fr: string } }[]; locale: string }) => (
  <ul className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
    {photos.map((p) => (
      <li key={p.src}><Image src={p.src} alt={tx(p.alt, locale)} width={1200} height={900} sizes="(min-width:1024px) 25vw, 50vw" className="aspect-[4/3] w-full rounded-lg object-cover" /></li>
    ))}
  </ul>
);

export default async function Dpp4euPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = copy(locale);
  const mail = `mailto:${conf.contactEmail}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "DPP4EU 2027 – European Conference on Digital Product Passports",
    description: c.metaDesc,
    startDate: conf.startDate,
    endDate: conf.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
    location: [
      {
        "@type": "Place",
        name: conf.venue.name,
        address: { "@type": "PostalAddress", streetAddress: conf.venue.street, postalCode: conf.venue.postalCode, addressLocality: "Brussels", addressCountry: "BE" },
      },
      { "@type": "VirtualLocation", url: `https://digipass-europe.eu/${locale}/dpp4eu` },
    ],
    image: ["https://digipass-europe.eu/dpp4eu/2026/plenary.jpg"],
    organizer: { "@type": "Organization", name: "DigiPass:Europe", url: "https://digipass-europe.eu" },
    offers: [
      { "@type": "Offer", name: c.members, price: conf.fees.members, priceCurrency: "EUR", validFrom: "2027-05-15" },
      { "@type": "Offer", name: c.nonMembers, price: conf.fees.nonMembers, priceCurrency: "EUR", validFrom: "2027-05-15" },
      { "@type": "Offer", name: c.online, price: 0, priceCurrency: "EUR", validFrom: "2027-05-15" },
    ],
  };

  return (
    <div className="bg-white text-[#071a3d]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* Section bar */}
      <nav aria-label="DPP4EU 2027" className="bg-[#071a3d] text-white">
        <div className="container-x flex items-center gap-6 overflow-x-auto border-b border-white/10 py-3 text-sm">
          <span className="shrink-0 font-semibold">DPP4EU 2027</span>
          <ul className="flex shrink-0 gap-5">
            {c.subnav.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-[#c9d6ea] hover:text-white">{label}</a></li>)}
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative overflow-hidden bg-[#071a3d] text-white">
        <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <Image src="/dpp4eu/logos/dpp4eu-transparent.png" alt="DPP4EU" width={1687} height={655} preload sizes="300px" className="mb-9 h-auto w-60 sm:w-72" />
            <p className="text-[15px] font-semibold text-[#7fdcef]">{c.eyebrow}</p>
            <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-7xl">DPP4EU <span className="text-[#39c6e3]">2027</span></h1>
            <p className="mt-4 text-2xl font-semibold sm:text-3xl">{c.subtitle}</p>
            <p className="mt-5 max-w-2xl text-lg text-[#c9d6ea]">{c.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#about" className="rounded-md bg-[#39c6e3] px-5 py-3 font-semibold text-[#071a3d] hover:bg-[#7fdcef]">{c.ctaExplore}</a>
              <a href="#call" className="rounded-md border border-white/35 px-5 py-3 font-semibold hover:border-white">{c.ctaCall}</a>
              <a href="#editions" className="rounded-md border border-white/35 px-5 py-3 font-semibold hover:border-white">{c.ctaEditions}</a>
            </div>
            <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-6">
              <li><p className="text-xl font-semibold">{tx(conf.dates, locale)}</p><p className="text-sm text-[#9fb2d3]">{c.twoDays}</p></li>
              <li><p className="text-xl font-semibold">{c.ccab}</p><p className="text-sm text-[#9fb2d3]">{c.ccabShort}</p></li>
              <li><p className="text-xl font-semibold">{c.third}</p><p className="text-sm text-[#9fb2d3]">{c.after}</p></li>
            </ul>
          </div>
          <div className="mx-auto w-full max-w-lg lg:col-span-5 lg:max-w-none">
            <EcosystemDiagram locale={locale} />
          </div>
        </div>
      </header>

      {/* About */}
      <section id="about" className="scroll-mt-4 py-20 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>{c.aboutEyebrow}</Eyebrow>
            <H2>{c.aboutTitle}</H2>
            <p className="mt-5 text-lg leading-relaxed text-[#3d5361]">{c.aboutText}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {dppPillars.map((p) => <li key={p.t.en} className="border-l-2 border-[#39c6e3] pl-4"><p className="font-semibold">{tx(p.t, locale)}</p><p className="mt-1 text-sm text-[#3d5361]">{tx(p.d, locale)}</p></li>)}
            </ul>
            <p className="mt-8 text-sm text-[#3d5361]">{c.aboutNote}</p>
          </div>
          <div className="lg:col-span-6">
            <Image src="/dpp4eu/2026/plenary.jpg" alt={c.plenaryAlt} width={1400} height={1050} preload sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-lg object-cover" />
          </div>
        </div>
      </section>

      {/* Themes */}
      <section id="themes" className="scroll-mt-4 bg-[#f4f6fa] py-20 lg:py-24">
        <div className="container-x">
          <Eyebrow>{c.themesEyebrow}</Eyebrow>
          <H2>{c.themesTitle}</H2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dppThemes.map((t, i) => (
              <li key={t.t.en} className="rounded-xl border border-[#dfe4ee] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <span className="text-sm font-semibold text-[#003399]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">{tx(t.t, locale)}</h3>
                <p className="mt-2 text-sm text-[#3d5361]">{tx(t.d, locale)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Call for contributions */}
      <section id="call" className="scroll-mt-4 bg-[#071a3d] py-20 text-white lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow dark>{c.callEyebrow}</Eyebrow>
            <H2 dark>{c.callTitle}</H2>
            <p className="mt-5 text-lg text-[#c9d6ea]">{c.callText}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[c.oral, c.poster].map((f) => <div key={f} className="rounded-lg border border-[#1f3a6b] bg-[#0c2552] p-5"><p className="font-semibold">{f}</p><p className="mt-1 text-sm text-[#9fb2d3]">{c.formatNote}</p></div>)}
            </div>
            <a href={mail} className="mt-8 inline-block rounded-md bg-[#39c6e3] px-5 py-3 font-semibold text-[#071a3d] hover:bg-[#7fdcef]">{c.submit}</a>
          </div>
          <div className="lg:col-span-5">
            <h3 className="text-lg font-semibold">{c.keyDates}</h3>
            <dl className="mt-4 divide-y divide-[#1f3a6b] border-y border-[#1f3a6b]">
              {dppKeyDates.map((d) => <div key={d.t.en} className="flex justify-between gap-4 py-3"><dt className="text-[#c9d6ea]">{tx(d.t, locale)}</dt><dd className="text-right font-semibold">{tx(d.v, locale)}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      {/* Programme */}
      <section id="programme" className="scroll-mt-4 py-20 lg:py-24">
        <div className="container-x">
          <Eyebrow>{c.progEyebrow}</Eyebrow>
          <H2>{c.progTitle}</H2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {dppDays.map((d) => <li key={d.k.en} className="rounded-lg border border-[#dfe4ee] bg-[#f9fafc] p-6"><p className="text-sm font-semibold text-[#003399]">{tx(d.k, locale)}</p><p className="mt-2 text-lg font-semibold">{tx(d.t, locale)}</p><p className="mt-2 text-[#3d5361]">{c.dayNote}</p></li>)}
          </ul>
          <h3 className="mt-12 text-xl font-semibold">{c.speakers}</h3>
          <p className="mt-2 text-[#3d5361]">{c.speakersNote}</p>
        </div>
      </section>

      {/* Who should attend */}
      <section className="bg-[#f4f6fa] py-20 lg:py-24">
        <div className="container-x">
          <Eyebrow>{c.audEyebrow}</Eyebrow>
          <H2>{c.audTitle}</H2>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {dppAudience.map((a, i) => <li key={a.t.en} className="rounded-lg bg-white p-6"><span className="text-sm font-semibold text-[#176c47]">{String(i + 1).padStart(2, "0")}</span><p className="mt-2 font-semibold">{tx(a.t, locale)}</p><p className="mt-1 text-sm text-[#3d5361]">{tx(a.d, locale)}</p></li>)}
          </ol>
        </div>
      </section>

      {/* Community */}
      <section id="partners" className="scroll-mt-4 py-20 lg:py-24">
        <div className="container-x">
          <Eyebrow>{c.commEyebrow}</Eyebrow>
          <H2>{c.commTitle}</H2>
          <p className="mt-4 max-w-3xl text-[#3d5361]">{c.commNote}</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {dppPartnerGroups.map((g) => <div key={g.t.en} className="rounded-lg border border-[#dfe4ee] bg-[#f9fafc] p-6"><h3 className="text-sm font-semibold text-[#3d5361]">{tx(g.t, locale)}</h3><ul className="mt-4 flex flex-wrap gap-2">{g.items.map((n) => <Chip key={n}>{n}</Chip>)}</ul></div>)}
          </div>
          <ul className="mt-5 grid gap-5 sm:grid-cols-3">
            {dppLogos.map((l) => {
              const img = <Image src={l.src} alt={l.alt} width={l.w} height={l.h} className="h-14 w-auto object-contain" />;
              const box = "flex h-24 items-center justify-center rounded-lg border border-[#dfe4ee] bg-white p-4";
              return <li key={l.src}>{l.href ? <a href={l.href} className={`${box} hover:border-[#003399]`}>{img}</a> : <div className={box}>{img}</div>}</li>;
            })}
          </ul>

          <h3 className="mt-14 text-2xl font-semibold">{c.projTitle}</h3>
          <p className="mt-2 max-w-3xl text-[#3d5361]">{dppProjects2026.length} {c.projNote}</p>
          <ul className="mt-5 flex flex-wrap gap-2">{dppProjects2026.map((p) => <Chip key={p}>{p}</Chip>)}</ul>

          <h3 className="mt-14 text-2xl font-semibold">{c.committee}</h3>
          <ul className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-7">
            {dppCommittee.map((m) => (
              <li key={m.name}>
                <Image src={m.photo} alt={m.name} width={400} height={400} sizes="(min-width:1024px) 14vw, 45vw" className="aspect-square w-full rounded-lg object-cover object-top" />
                <p className="mt-2 font-semibold">{m.name}</p>
                <p className="text-sm text-[#3d5361]">{tx(m.org, locale)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Registration, partnership, venue */}
      <section className="bg-[#f4f6fa] py-20 lg:py-24">
        <div className="container-x grid gap-5 lg:grid-cols-3">
          <div id="register" className="flex scroll-mt-4 flex-col gap-3 rounded-xl border border-[#dfe4ee] bg-white p-7">
            <Eyebrow>{c.regEyebrow}</Eyebrow>
            <h3 className="text-2xl font-semibold">{c.regTitle}</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-[#f4f6fa] p-3"><p className="text-2xl font-bold">{fmtEur(conf.fees.members, locale)}</p><p className="text-sm text-[#3d5361]">{c.members}</p></div>
              <div className="rounded-lg bg-[#f4f6fa] p-3"><p className="text-2xl font-bold">{fmtEur(conf.fees.nonMembers, locale)}</p><p className="text-sm text-[#3d5361]">{c.nonMembers}</p></div>
              <div className="col-span-2 flex items-baseline gap-3 rounded-lg bg-[#e9f6ef] p-3"><p className="text-2xl font-bold text-[#176c47]">{fmtEur(0, locale)}</p><p className="text-sm text-[#3d5361]">{c.online}</p></div>
            </div>
            <p className="text-[#3d5361]">{c.regText}</p>
            <Link href="/join" className="mt-auto font-semibold text-[#003399] hover:underline">{c.becomeMember} →</Link>
          </div>
          <div id="partner" className="flex scroll-mt-4 flex-col gap-3 rounded-xl border border-[#dfe4ee] bg-white p-7">
            <Eyebrow>{c.partEyebrow}</Eyebrow>
            <h3 className="text-2xl font-semibold">{c.partTitle}</h3>
            <p className="text-[#3d5361]">{c.partText}</p>
            <a href={mail} className="mt-auto font-semibold text-[#003399] hover:underline">{c.contactOrg} →</a>
          </div>
          <div id="venue" className="flex scroll-mt-4 flex-col gap-3 rounded-xl border border-[#dfe4ee] bg-white p-7">
            <Eyebrow>{c.venueEyebrow}</Eyebrow>
            <h3 className="text-2xl font-semibold">{conf.venue.name}</h3>
            <address className="not-italic text-[#3d5361]">{conf.venue.street}, {conf.venue.postalCode} {tx(conf.venue.city, locale)}, {tx(conf.venue.country, locale)}<br />{tx(conf.dates, locale)}, {c.twoDays}</address>
            <p className="text-[#3d5361]">{c.venueNote}</p>
          </div>
        </div>
      </section>

      {/* Previous editions */}
      <section id="editions" className="scroll-mt-4 bg-[#071a3d] py-20 text-white lg:py-24">
        <div className="container-x">
          <Eyebrow dark>{c.edEyebrow}</Eyebrow>
          <H2 dark>{c.edTitle}</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {dppEditions.map((e) => (
              <a key={e.year} href={conf.archiveUrl} className="flex flex-col rounded-xl border border-[#1f3a6b] bg-[#0c2552] p-8 hover:border-[#39c6e3]">
                <span className="text-sm font-medium text-[#7fdcef]">{tx(e.tag, locale)}</span>
                <span className="mt-2 text-4xl font-bold tracking-tight">{e.year}</span>
                <span className="mt-1 font-medium text-[#e6eefb]">{tx(e.when, locale)}</span>
                <span className="text-sm text-[#9fb2d3]">{tx(e.where, locale)}</span>
                <span className="mt-5 block border-t border-[#1f3a6b]">{e.items.map((i) => <span key={i.en} className="block border-b border-[#1f3a6b] py-2.5 text-[#c9d6ea]">{tx(i, locale)}</span>)}</span>
                <span className="mt-6 font-semibold text-[#39c6e3]">{c.viewArchive} →</span>
              </a>
            ))}
          </div>

          <h3 className="mt-14 text-xl font-semibold">{c.pics2025}</h3>
          <p className="mt-1 text-sm text-[#9fb2d3]">{c.pics2025Note}</p>
          <Gallery photos={dppPhotos2025} locale={locale} />

          <h3 className="mt-14 text-xl font-semibold">{c.pics2026}</h3>
          <p className="mt-1 text-sm text-[#9fb2d3]">{c.pics2026Note}</p>
          <Gallery photos={dppPhotos2026} locale={locale} />

          <a href={conf.livestream2026} className="mt-10 grid items-center gap-8 rounded-xl border border-[#1f3a6b] bg-[#0c2552] p-6 hover:border-[#39c6e3] md:grid-cols-12">
            <span className="relative block md:col-span-7">
              <Image src="/dpp4eu/2026/livestream.jpg" alt={c.liveAlt} width={1280} height={720} sizes="(min-width:768px) 55vw, 100vw" className="aspect-video w-full rounded-lg object-cover" />
              <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#071a3d]/85" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff" /></svg>
              </span>
            </span>
            <span className="flex flex-col gap-3 md:col-span-5">
              <span className="text-sm font-medium text-[#7fdcef]">{c.liveTag}</span>
              <span className="text-2xl font-semibold">{c.liveTitle}</span>
              <span className="text-[#c9d6ea]">{c.liveText}</span>
              <span className="font-semibold text-[#39c6e3]">{c.liveCta} →</span>
            </span>
          </a>
        </div>
      </section>

      {/* Final call to action */}
      <section className="py-20 lg:py-24">
        <div className="container-x text-center">
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">{c.finalTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#3d5361]">{c.finalText}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#call" className="rounded-md bg-[#071a3d] px-5 py-3 font-semibold text-white hover:bg-[#003399]">{c.ctaCall}</a>
            <Link href="/join" className="rounded-md border border-[#071a3d] px-5 py-3 font-semibold hover:bg-[#f4f6fa]">{c.becomeMember}</Link>
          </div>
          <p className="mt-6 text-sm text-[#3d5361]">{c.contact}: <a href={mail} className="text-[#003399] hover:underline">{conf.contactEmail}</a></p>
        </div>
      </section>
    </div>
  );
}
