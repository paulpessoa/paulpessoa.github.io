/** Language independent facts: ids, links, dates and stacks. Text lives in src/i18n. */
export const links = {
  github: 'https://github.com/paulpessoa',
  linkedin: 'https://www.linkedin.com/in/paulmspessoa',
};

const gh = (repo: string) => `https://github.com/paulpessoa/${repo}`;

export type CaseId = 'menvo' | 'tanatv';

export const cases: { id: CaseId; live?: string; privateCode: boolean; stack: string[] }[] = [
  { id: 'menvo', live: 'https://www.menvo.com.br', privateCode: true, stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Postgres RLS', 'LangGraph', 'MCP'] },
  { id: 'tanatv', live: 'https://tanatv.vercel.app', privateCode: true, stack: ['Next.js', 'Neon Postgres', 'Drizzle', 'Better Auth', 'Cloudflare R2', 'Roku', 'webOS'] },
];

export const productIds = ['estagionauta', 'gagaList', 'alexa', 'mcp', 'elm327', 'leilometro', 'notidem', 'umamusica', 'recpass'] as const;
export type ProductId = (typeof productIds)[number];

export const products: Record<ProductId, { repo?: string; live?: string; shot?: string; stack: string[] }> = {
  estagionauta: { repo: gh('estagionauta'), live: 'https://estagionauta.com.br', shot: 'estagionauta', stack: ['React', 'Vite', 'Hono', 'Supabase', 'Stripe'] },
  gagaList: { live: 'https://gaga-list.vercel.app', shot: 'gaga-list', stack: ['Next.js', 'PWA', 'Supabase', 'Stripe', 'MCP'] },
  alexa: { stack: ['Alexa Skills Kit', 'LLM', 'Zod', 'OAuth 2.0', 'Supabase RLS'] },
  mcp: { repo: gh('estagionauta-mcp'), stack: ['TypeScript', 'MCP SDK', 'Cloudflare Workers'] },
  elm327: { repo: gh('elm327-scanner'), live: 'https://paulpessoa.github.io/elm327-scanner/', shot: 'elm327', stack: ['JavaScript', 'Web Bluetooth', 'Web Serial', 'PWA'] },
  leilometro: { repo: gh('leilometro-extensao'), live: 'https://chromewebstore.google.com/detail/oifmcimfbbbjenddghinhddmmihfolpi/', shot: 'leilometro', stack: ['Chrome MV3', 'JavaScript', 'node:test'] },
  notidem: { repo: gh('notidem'), live: 'https://paulpessoa.github.io/notidem/', shot: 'notidem', stack: ['Chrome MV3', 'JavaScript', 'LLM APIs'] },
  umamusica: { repo: gh('umamusica'), live: 'https://umamusica.vercel.app', shot: 'umamusica', stack: ['React', 'Express', 'Supabase', 'Gemini', 'Mercado Pago'] },
  recpass: { repo: gh('recpass'), live: 'https://recpass.vercel.app', shot: 'recpass', stack: ['Next.js', 'Leaflet', 'NFC', 'LLM agent'] },
};

export const mcpTools = ['calculate_recess', 'search_agencies', 'get_agency_details', 'check_credits', 'redeem_coupon', 'check_candidatures', 'candidatura_stats'];

/** Highlights. `photo` is the expected file name (without extension) in src/assets/events. */
export const hackathonIds = ['latinoware', 'likeaboss', 'startupway', 'segovia'] as const;
export type HackathonId = (typeof hackathonIds)[number];
export const hackathonPhotos: Record<HackathonId, string> = {
  latinoware: 'latinoware-2020',
  likeaboss: 'like-a-boss-2020',
  startupway: 'startup-way-health-2024',
  segovia: 'hackerfest-segovia-2020',
};

export const mentoringIds = ['menvo', 'chingu', 'sertao', 'hacarthon', 'hackingrio', 'abstartups', 'monolitos'] as const;
export type MentoringId = (typeof mentoringIds)[number];
export const mentoringPhotos: Record<MentoringId, string> = {
  menvo: 'mentoring-menvo',
  chingu: 'mentoring-chingu',
  sertao: 'mentoring-sertao-inovador',
  hacarthon: 'mentoring-hacarthon-2026',
  hackingrio: 'mentoring-hacking-rio',
  abstartups: 'mentoring-abstartups',
  monolitos: 'mentoring-monolitos-valley',
};

/** Confirmed events only, newest first. */
export const archive = [
  ['expo2026', '11/2026'],
  ['suape2026', '06/2026'],
  ['hacarthon', '06/2026'],
  ['devfest2025', '12/2025'],
  ['boracriar', '2025'],
  ['impulsiona', '11/2025'],
  ['bis2025', '11/2025'],
  ['tdc2025', '10/2025'],
  ['monolitos2025', '10/2025'],
  ['suape2025', '07/2025'],
  ['santander', '07/2025'],
  ['sertao2025', '06-07/2025'],
  ['hackercidadao', '05/2025'],
  ['tdcia2024', '11/2024'],
  ['hackacu', '08/2023'],
  ['questrade', '07/2023'],
  ['patronos2022', '08/2022'],
  ['fbjc2022', '06/2022'],
  ['recode', '04/2022'],
  ['centelha', '02-04/2022'],
  ['ciee', '11-12/2021'],
  ['hackingrio2021', '11/2021'],
  ['edutech', '09/2021'],
  ['eurekathon', '08/2021'],
  ['tropeiros', '07/2021'],
  ['campusparty', '07/2021'],
  ['patronos2021', '05-06/2021'],
  ['hackgov', '01-02/2021'],
  ['socialhack', '12/2020'],
  ['ideathonbem', '12/2020'],
  ['allin', '12/2020'],
  ['rhackathon', '11/2020'],
  ['megahack5', '11/2020'],
  ['hackingrio2020', '10/2020'],
  ['fbjc2020', '07/2020'],
  ['ccr', '06/2020'],
  ['coronathon', '06/2020'],
  ['jastartup', '05/2020'],
  ['hackinghelp', '05/2020'],
  ['megahack2', '05/2020'],
  ['sancathon', '04/2020'],
  ['nasa2019', '09-10/2019'],
  ['glh2019', '02/2019'],
  ['sebrae2016', '03/2016'],
] as const;
export type ArchiveId = (typeof archive)[number][0];

export const programIds = ['pathpeer', 'talkntalk', 'cibervoluntarios', 'pmi'] as const;
export type ProgramId = (typeof programIds)[number];
