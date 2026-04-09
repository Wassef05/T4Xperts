import React, { createContext, useContext, useState } from 'react';

export type Lang = 'en' | 'de';

export interface Translations {
  nav: {
    forCompanies: string;
    services: string;
    process: string;
    contact: string;
  };
  hero: {
    tagline: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    description: string;
    badge1: string;
    badge2: string;
    badge3: string;
    ctaPrimary: string;
    ctaSecondary: string;
    whyTitle: string;
    why: { title: string; desc: string }[];
    scroll: string;
  };
  about: {
    label: string;
    title: string;
    p1: string;
    p2: string;
    stat1: { value: string; label: string };
    stat2: { value: string; label: string };
    stat3: { value: string; label: string };
    cards: { title: string; desc: string }[];
  };
  services: {
    label: string;
    title: string;
    items: { title: string; desc: string; cta: string }[];
  };
  process: {
    label: string;
    title: string;
    steps: { title: string; desc: string }[];
    readyCopy: string;
    ctaStart: string;
  };
  contact: {
    label: string;
    title: string;
    getInTouch: string;
    intro: string;
    freeTitle: string;
    freeDesc: string;
    labelName: string;
    labelEmail: string;
    labelCompany: string;
    labelMessage: string;
    placeholderName: string;
    placeholderEmail: string;
    placeholderCompany: string;
    placeholderMessage: string;
    send: string;
    responseNote: string;
    successTitle: string;
    successDesc: string;
    addr: { label: string; value: string };
    phone: { label: string; value: string };
    email: { label: string; value: string };
  };
  footer: {
    tagline: string;
    badge: string;
    servicesTitle: string;
    companyTitle: string;
    contactTitle: string;
    links: { label: string; href: string }[];
    company: { label: string; href: string }[];
    copyright: string;
    language: string;
  };
}

const en: Translations = {
  nav: {
    forCompanies: 'For Companies',
    services: 'Services',
    process: 'Recruitment Process',
    contact: 'Contact',
  },
  hero: {
    tagline: 'Your Partner for Qualified Talent',
    titleMain: 'T4xperts delivers ',
    titleAccent: 'professionals!',
    subtitle: 'Hire without borders',
    description:
      'We connect German companies with highly qualified Tunisian professionals.',
    badge1: 'Professional',
    badge2: 'Reliable',
    badge3: 'Sustainable',
    ctaPrimary: 'For Companies',
    ctaSecondary: 'Our Recruitment Process',
    whyTitle: 'Why T4Xperts?',
    why: [
      { title: 'Complete Service', desc: 'From recruitment to full integration in Germany' },
      { title: 'Language Preparation', desc: 'German courses & cultural preparation included' },
      { title: 'No Bureaucracy', desc: 'We handle all visa, permits & administrative work' },
      { title: 'Long-term Support', desc: 'Ongoing care after successful placement' },
    ],
    scroll: 'Scroll',
  },
  about: {
    label: 'About Us',
    title: 'Your reliable partner for sustainable recruitment',
    p1: 'T4xperts takes over the entire process from the first contact to full integration in Germany, saving you time, costs, and bureaucracy.',
    p2: 'We recruit, train (German language + cultural preparation), support relocation, and integrate Tunisian professionals so that you can hire just as easily as you would locally.',
    stat1: { value: '100%', label: 'End-to-end Process' },
    stat2: { value: '3+', label: 'Sectors Covered' },
    stat3: { value: '0', label: 'Bureaucracy for You' },
    cards: [
      {
        title: 'Free Consultation',
        desc: 'We discuss your required skills, qualifications, desired start dates, and any special requirements to align our recruitment approach perfectly with your expectations.',
      },
      {
        title: 'Tailored Recruitment',
        desc: 'Finding, hiring, and integrating qualified professionals from Tunisia has never been easier. T4Xperts accompanies you step by step – efficiently and transparently.',
      },
      {
        title: 'Ongoing Support',
        desc: 'Even after successful placement, we continue to support your new employee to ensure long-term success and seamless integration.',
      },
    ],
  },
  services: {
    label: 'Our Services',
    title: 'Qualified professionals from Tunisia',
    items: [
      {
        title: 'Crafts & Trades',
        desc: 'Experienced craftsmen for your company – from electricians to mechanics. Skilled professionals ready to integrate into your workforce.',
        cta: 'Get in touch →',
      },
      {
        title: 'Nurses',
        desc: 'Qualified healthcare professionals with solid training and empathy. Dedicated caregivers prepared for the German healthcare system.',
        cta: 'Get in touch →',
      },
      {
        title: 'Hospitality Professionals',
        desc: 'Service-oriented professionals for gastronomy and hospitality. Passionate experts bringing Mediterranean warmth to your establishment.',
        cta: 'Get in touch →',
      },
    ],
  },
  process: {
    label: '6 Steps to Your New Employee',
    title: 'Our proven recruitment process',
    steps: [
      { title: 'Needs Assessment', desc: 'We analyze your specific personnel needs and define the ideal candidate profile.' },
      { title: 'Interviews', desc: 'Professional pre-selection and conducting of interviews with qualified candidates.' },
      { title: 'Onboarding / Admin', desc: 'Complete administrative processing including visa, work permit, and contract drafting.' },
      { title: 'Language Preparation', desc: 'Intensive German courses and cultural preparation for a successful start.' },
      { title: 'Recognition', desc: 'Support in the recognition of qualifications and certificates.' },
      { title: 'Integration', desc: 'Support during the onboarding phase and long-term care for your new employee.' },
    ],
    readyCopy: 'Ready to start hiring the right talent?',
    ctaStart: 'Start the Process',
  },
  contact: {
    label: 'Contact T4Xperts',
    title: "Let's solve your personnel challenges together",
    getInTouch: 'Get in Touch',
    intro: 'Reach out to discuss how T4Xperts can support your company in finding and integrating the right professionals from Tunisia.',
    freeTitle: 'Free Initial Consultation',
    freeDesc: 'In a brief meeting, we discuss your required skills, desired start dates, and special requirements — at no cost.',
    labelName: 'Full Name',
    labelEmail: 'Email Address',
    labelCompany: 'Company Name',
    labelMessage: 'Message',
    placeholderName: 'Your name',
    placeholderEmail: 'your@company.de',
    placeholderCompany: 'Your company',
    placeholderMessage: 'Describe your personnel needs, required skills, and any special requirements...',
    send: 'Send Message',
    responseNote: 'We typically respond within 24 hours on business days.',
    successTitle: 'Message Sent!',
    successDesc: "Thank you for reaching out. We'll get back to you within 24 hours.",
    addr: { label: 'Address', value: '71120 Grafenau, Germany' },
    phone: { label: 'Phone', value: '+49 176 70547070' },
    email: { label: 'Email', value: 'info@t4xperts.de' },
  },
  footer: {
    tagline: 'Your partner for qualified professionals from Tunisia.',
    badge: 'Professional. Reliable. Sustainable.',
    servicesTitle: 'Services',
    companyTitle: 'Company',
    contactTitle: 'Contact',
    links: [
      { label: 'Crafts & Trades', href: '#services' },
      { label: 'Nurses', href: '#services' },
      { label: 'Hospitality Professionals', href: '#services' },
    ],
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Recruitment Process', href: '#process' },
      { label: 'Contact', href: '#contact' },
    ],
    copyright: `© ${new Date().getFullYear()} T4Xperts. All rights reserved.`,
    language: 'Language:',
  },
};

const de: Translations = {
  nav: {
    forCompanies: 'Für Unternehmen',
    services: 'Leistungen',
    process: 'Recruitingprozess',
    contact: 'Kontakt',
  },
  hero: {
    tagline: 'Ihr Partner für qualifizierte Fachkräfte',
    titleMain: 'T4xperts liefert Fachkräfte!',
    titleAccent: 'professionals!',
    subtitle: 'Einstellen ohne Grenzen',
    description:
      'Wir verbinden deutsche Unternehmen mit hochqualifizierten tunesischen Fachkräften.',
    badge1: 'Professionell',
    badge2: 'Zuverlässig',
    badge3: 'Nachhaltig',
    ctaPrimary: 'Für Unternehmen',
    ctaSecondary: 'Unser Recruitingprozess',
    whyTitle: 'Warum T4Xperts?',
    why: [
      { title: 'Komplettservice', desc: 'Von der Rekrutierung bis zur vollständigen Integration in Deutschland' },
      { title: 'Sprachvorbereitung', desc: 'Deutschkurse & kulturelle Vorbereitung inklusive' },
      { title: 'Kein Bürokratieaufwand', desc: 'Wir übernehmen Visum, Genehmigungen & Verwaltung' },
      { title: 'Langfristige Begleitung', desc: 'Betreuung auch nach der erfolgreichen Vermittlung' },
    ],
    scroll: 'Scrollen',
  },
  about: {
    label: 'Über uns',
    title: 'Ihr zuverlässiger Partner für nachhaltiges Recruiting',
    p1: 'T4xperts übernimmt den gesamten Prozess vom ersten Kontakt bis zur vollständigen Integration in Deutschland – und spart Ihnen Zeit, Kosten und Bürokratie.',
    p2: 'Wir rekrutieren, schulen (Deutsch + kulturelle Vorbereitung), unterstützen bei der Relocation und integrieren tunesische Fachkräfte – so einfach wie eine lokale Einstellung.',
    stat1: { value: '100%', label: 'Kompletter Prozess' },
    stat2: { value: '3+', label: 'Branchen abgedeckt' },
    stat3: { value: '0', label: 'Bürokratieaufwand für Sie' },
    cards: [
      {
        title: 'Kostenfreie Beratung',
        desc: 'Wir besprechen Ihre Anforderungen, Qualifikationen, gewünschte Starttermine und Sonderwünsche – kostenfrei und unverbindlich.',
      },
      {
        title: 'Maßgeschneidertes Recruiting',
        desc: 'Die Suche, Einstellung und Integration qualifizierter Fachkräfte aus Tunesien war noch nie so einfach – Schritt für Schritt, effizient und transparent.',
      },
      {
        title: 'Laufende Betreuung',
        desc: 'Auch nach der erfolgreichen Vermittlung begleiten wir Ihren neuen Mitarbeiter für eine nachhaltige Integration.',
      },
    ],
  },
  services: {
    label: 'Unsere Leistungen',
    title: 'Qualifizierte Fachkräfte aus Tunesien',
    items: [
      {
        title: 'Handwerk & Gewerbe',
        desc: 'Erfahrene Fachkräfte für Ihr Unternehmen – von Elektrikern bis zu Mechanikern. Bereit zur Integration in Ihr Team.',
        cta: 'Jetzt anfragen →',
      },
      {
        title: 'Pflegefachkräfte',
        desc: 'Qualifizierte Pflegekräfte mit fundierter Ausbildung und Einfühlungsvermögen – vorbereitet auf das deutsche Gesundheitssystem.',
        cta: 'Jetzt anfragen →',
      },
      {
        title: 'Gastgewerbe-Profis',
        desc: 'Serviceorientierte Fachkräfte für Gastronomie und Hotellerie – mit mediterranem Flair für Ihren Betrieb.',
        cta: 'Jetzt anfragen →',
      },
    ],
  },
  process: {
    label: '6 Schritte zu Ihrer neuen Fachkraft',
    title: 'Unser bewährter Recruitingprozess',
    steps: [
      { title: 'Bedarfsanalyse', desc: 'Wir analysieren Ihren Personalbedarf und definieren das ideale Kandidatenprofil.' },
      { title: 'Interview', desc: 'Fachkundige Vorauswahl und Durchführung von Interviews mit geeigneten Kandidaten.' },
      { title: 'Onboarding / Admin', desc: 'Vollständige Verwaltungsabwicklung inkl. Visum, Arbeitserlaubnis und Vertragsgestaltung.' },
      { title: 'Sprachvorbereitung', desc: 'Intensive Deutschkurse und kulturelle Vorbereitung für einen erfolgreichen Start.' },
      { title: 'Anerkennung', desc: 'Unterstützung bei der Anerkennung von Qualifikationen und Zertifikaten.' },
      { title: 'Integration', desc: 'Begleitung in der Einarbeitungsphase und langfristige Betreuung.' },
    ],
    readyCopy: 'Bereit, die richtigen Fachkräfte zu finden?',
    ctaStart: 'Prozess starten',
  },
  contact: {
    label: 'Kontakt zu T4Xperts',
    title: 'Lassen Sie uns Ihre Personalherausforderungen gemeinsam lösen',
    getInTouch: 'Kontakt aufnehmen',
    intro: 'Sprechen Sie uns an – wir helfen Ihnen, die richtigen Fachkräfte aus Tunesien zu finden und erfolgreich zu integrieren.',
    freeTitle: 'Kostenfreie Erstberatung',
    freeDesc: 'In einem kurzen Gespräch besprechen wir Ihre Anforderungen, gewünschte Starttermine und Sonderwünsche – völlig kostenlos.',
    labelName: 'Vollständiger Name',
    labelEmail: 'E-Mail-Adresse',
    labelCompany: 'Firmenname',
    labelMessage: 'Nachricht',
    placeholderName: 'Ihr Name',
    placeholderEmail: 'ihre@firma.de',
    placeholderCompany: 'Ihr Unternehmen',
    placeholderMessage: 'Beschreiben Sie Ihren Personalbedarf, erforderliche Qualifikationen und besondere Anforderungen...',
    send: 'Nachricht senden',
    responseNote: 'Wir antworten in der Regel innerhalb von 24 Stunden an Werktagen.',
    successTitle: 'Nachricht gesendet!',
    successDesc: 'Vielen Dank für Ihre Anfrage. Wir melden uns innerhalb von 24 Stunden.',
    addr: { label: 'Adresse', value: '71120 Grafenau, Deutschland' },
    phone: { label: 'Telefon', value: '+49 176 70547070' },
    email: { label: 'E-Mail', value: 'info@t4xperts.de' },
  },
  footer: {
    tagline: 'Ihr Partner für qualifizierte Fachkräfte aus Tunesien.',
    badge: 'Professionell. Zuverlässig. Nachhaltig.',
    servicesTitle: 'Leistungen',
    companyTitle: 'Unternehmen',
    contactTitle: 'Kontakt',
    links: [
      { label: 'Handwerk & Gewerbe', href: '#services' },
      { label: 'Pflegefachkräfte', href: '#services' },
      { label: 'Gastgewerbe-Profis', href: '#services' },
    ],
    company: [
      { label: 'Über uns', href: '#about' },
      { label: 'Recruitingprozess', href: '#process' },
      { label: 'Kontakt', href: '#contact' },
    ],
    copyright: `© ${new Date().getFullYear()} T4Xperts. Alle Rechte vorbehalten.`,
    language: 'Sprache:',
  },
};

export const translations: Record<Lang, Translations> = { en, de };

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LangContext = createContext<LangContextType>({
  lang: 'en',
  setLang: () => {},
  t: en,
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
