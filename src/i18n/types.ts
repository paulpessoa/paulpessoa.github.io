/** Every language file must satisfy this shape: a missing key fails `astro check`. */
import type { ProductId, ArchiveId, ProgramId, HackathonId, MentoringId, CaseId } from '../data/site';

export type Lang = 'en' | 'pt' | 'es';

export interface CaseStudy {
  title: string;
  kicker: string;
  summary: string;
  status: string;
  facts: { label: string; value: string }[];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  captions: string[];
}

export interface Dict {
  meta: { title: string; description: string; ogAlt: string };
  nav: { work: string; experience: string; products: string; community: string; about: string; archive: string; skip: string; theme: string; language: string; home: string };
  hero: {
    role: string;
    years: string;
    value: string;
    portraitAlt: string;
    proofs: { title: string; text: string; source: string }[];
    availability: { label: string; value: string }[];
    seeWork: string;
  };
  work: { title: string; intro: string; readCase: string; live: string; privateCode: string };
  cases: Record<CaseId, CaseStudy>;
  experience: { title: string; items: { role: string; org: string; period: string; points: string[]; tags: string[] }[]; earlier: string };
  products: { title: string; intro: string; code: string; open: string; items: Record<ProductId, { name: string; line: string; status: string; alt: string }>; mcpCaption: string; alexaCaption: string; alexaSteps: string[] };
  community: {
    title: string;
    intro: string;
    hackathonsTitle: string;
    labels: { problem: string; built: string; role: string; result: string; after: string };
    hackathons: Record<HackathonId, { name: string; date: string; problem?: string; built: string; role: string; result: string; after?: string; photoAlt: string }>;
    mentoringTitle: string;
    mentoringIntro: string;
    mentoring: Record<MentoringId, { name: string; period: string; text: string; photoAlt: string }>;
    archiveLink: string;
  };
  about: {
    photoAlt: string;
    title: string;
    principlesTitle: string;
    principles: { heading: string; text: string }[];
    aiTitle: string;
    aiText: string;
    skillsTitle: string;
    skills: { group: string; items: string }[];
    educationTitle: string;
    education: string[];
    languagesTitle: string;
    languages: string;
  };
  archive: {
    title: string;
    description: string;
    intro: string;
    cols: { date: string; event: string; role: string; project: string; result: string };
    rows: Record<ArchiveId, { event: string; role: string; project?: string; result?: string }>;
    programsTitle: string;
    programCols: { period: string; program: string; role: string };
    programs: Record<ProgramId, { period: string; program: string; role: string }>;
  };
  casePage: { back: string; visit: string };
  footer: { contact: string; note: string };
  notFound: { title: string; text: string; back: string };
}
