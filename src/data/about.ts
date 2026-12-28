import type { LocalizedText } from '../i18n/translations';

export interface AwardItem {
  id: string;
  year: string;
  title: LocalizedText;
  detail: LocalizedText;
  location: LocalizedText;
}

export interface TimelineEntry {
  id: string;
  year: '2026' | '2025' | '2024' | '2023';
  category: LocalizedText;
  title: string;
  location: LocalizedText;
  note: LocalizedText;
}

export const BIO_PARAGRAPHS: { en: string[]; ro: string[] } = {
  en: [
    'Robert-Emanuel Rusu, known artistically as BETO, is an interdisciplinary visual artist and new media designer based in Iași, Romania. Holding both a BA and an MA in Photography & Video Art from the „George Enescu” National University of Arts (UNAGE) in Iași, his practice operates at the intersection of spatial projection, interactive installation, and algorithmic aesthetics—examining posthuman perception, fragmented digital identity, and the quiet tension between human memory and automated systems.',
    'Beyond his independent exhibition practice, BETO is the founder of Amplified Mind Flow (AMF), a creative studio delivering architectural video mapping, stage video design, and live audiovisual direction, and co-founder of Inițiativa CADRU, a cultural platform dedicated to contemporary visual discourse. Previously recognized with the Global Trendsetter Award by Meta for AR experiences surpassing 29 million users, he brings the same sculptural precision to international festivals, contemporary galleries, and theatrical stages.',
  ],
  ro: [
    'Robert-Emanuel Rusu, cunoscut artistic ca BETO, este artist vizual interdisciplinar și designer new media activând din Iași, România. Absolvent de licență și masterat în Fotografie și Artă Video la Universitatea Națională de Arte „George Enescu” (UNAGE) din Iași, practica sa se află la intersecția dintre proiecția spațială, instalația interactivă și estetica algoritmică — investigând percepția postumană, identitatea digitală fragmentată și tensiunea tăcută dintre memoria umană și sistemele automatizate.',
    'Dincolo de activitatea expozițională independentă, BETO este fondatorul Amplified Mind Flow (AMF), un studio creativ dedicat video mapping-ului arhitectural, designului video scenic și direcției audiovizuale live, precum și co-fondator al Inițiativei CADRU, o platformă culturală orientată spre discursul vizual contemporan. Distins anterior cu premiul Global Trendsetter acordat de Meta pentru experiențe AR care au depășit 29 de milioane de utilizatori, el transpune aceeași rigoare sculpturală pe scene internaționale, în galerii contemporane și în producții teatrale.',
  ],
};

export const GRANTS_AND_AWARDS: AwardItem[] = [
  {
    id: 'aw-01',
    year: '2026',
    title: {
      en: 'Resident — CLASSIXLAB',
      ro: 'Rezident — CLASSIXLAB',
    },
    detail: {
      en: 'Interdisciplinary classical music & new media residency program',
      ro: 'Program de rezidență interdisciplinară muzică clasică & new media',
    },
    location: { en: 'Iași, RO', ro: 'Iași, RO' },
  },
  {
    id: 'aw-02',
    year: '2026',
    title: {
      en: 'Invited Artist — Erasmus+ Volumens Festival',
      ro: 'Artist Invitat — Erasmus+ Volumens Festival',
    },
    detail: {
      en: 'International festival of art, science, technology, and music',
      ro: 'Festival internațional de artă, știință, tehnologie și muzică',
    },
    location: { en: 'Valencia, ES', ro: 'Valencia, ES' },
  },
  {
    id: 'aw-03',
    year: '2026',
    title: {
      en: 'Invited Artist — Erasmus Ars Electronica',
      ro: 'Artist Invitat — Erasmus Ars Electronica',
    },
    detail: {
      en: 'Global showcase for media art, technology, and society',
      ro: 'Platformă globală pentru artă media, tehnologie și societate',
    },
    location: { en: 'Linz, AT', ro: 'Linz, AT' },
  },
  {
    id: 'aw-04',
    year: '2026',
    title: {
      en: 'Invited Artist — FITS',
      ro: 'Artist Invitat — FITS',
    },
    detail: {
      en: 'Sibiu International Theatre Festival — stage video design (#BEREAL)',
      ro: 'Festivalul Internațional de Teatru de la Sibiu — design video (#BEREAL)',
    },
    location: { en: 'Sibiu, RO', ro: 'Sibiu, RO' },
  },
  {
    id: 'aw-05',
    year: '2025 & 2026',
    title: {
      en: '2× The Creative Scholarship',
      ro: '2× Bursa The Creative',
    },
    detail: {
      en: 'Romanian Creative Week scholarship supporting Feel the Void & Identități Fragmentate',
      ro: 'Bursa Romanian Creative Week pentru Feel the Void & Identități Fragmentate',
    },
    location: { en: 'RCW Iași, RO', ro: 'RCW Iași, RO' },
  },
  {
    id: 'aw-06',
    year: '2018–2024',
    title: {
      en: 'Global Trendsetter Award — Meta',
      ro: 'Premiul Global Trendsetter — Meta',
    },
    detail: {
      en: 'Meta Spark AR catalog surpassing 29M+ organic users worldwide',
      ro: 'Catalog Meta Spark AR cu peste 29M+ utilizatori organici globali',
    },
    location: { en: 'International', ro: 'Internațional' },
  },
];

export const TIMELINE_YEARS: Array<'2026' | '2025' | '2024' | '2023'> = [
  '2026',
  '2025',
  '2024',
  '2023',
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  // 2026
  {
    id: 'tl-2026-1',
    year: '2026',
    category: { en: 'Scholarship / Exhibition', ro: 'Bursă / Expoziție' },
    title: 'Identități Fragmentate',
    location: { en: 'RCW Iași & Bucharest', ro: 'RCW Iași & București' },
    note: {
      en: 'The Creative Scholarship ’26 — interactive video installation premiere.',
      ro: 'Bursa The Creative ’26 — premieră instalație video interactivă.',
    },
  },
  {
    id: 'tl-2026-2',
    year: '2026',
    category: { en: 'International / Residency', ro: 'Internațional / Rezidență' },
    title: 'Ars Electronica, Volumens & CLASSIXLAB',
    location: { en: 'Linz / Valencia / Iași', ro: 'Linz / Valencia / Iași' },
    note: {
      en: 'Invited Erasmus artist selections and CLASSIXLAB residency.',
      ro: 'Selecții de artist invitat Erasmus și rezidența CLASSIXLAB.',
    },
  },
  {
    id: 'tl-2026-3',
    year: '2026',
    category: { en: 'Video Mapping', ro: 'Video Mapping' },
    title: 'Ziua în care ai voie să visezi & Common Borders',
    location: { en: 'Dărăbani & Botoșani', ro: 'Dărăbani & Botoșani' },
    note: {
      en: 'Architectural projection productions via AMF & Inițiativa CADRU.',
      ro: 'Producții de proiecție arhitecturală prin AMF & Inițiativa CADRU.',
    },
  },
  {
    id: 'tl-2026-4',
    year: '2026',
    category: { en: 'Stage / Live Visuals', ro: 'Scenă / Visuals Live' },
    title: 'FITS (#BEREAL), LIBERĂ, Addams Family & Classix Live',
    location: { en: 'Sibiu / Chișinău / Galați / Bucharest', ro: 'Sibiu / Chișinău / Galați / București' },
    note: {
      en: 'Expanded theatrical video design and real-time concert operation.',
      ro: 'Proiecte extinse de design video teatral și operare live de concert.',
    },
  },
  // 2025
  {
    id: 'tl-2025-1',
    year: '2025',
    category: { en: 'Scholarship / Exhibition', ro: 'Bursă / Expoziție' },
    title: 'Feel the Void',
    location: { en: 'RCW Iași & Galeria Aparte', ro: 'RCW Iași & Galeria Aparte' },
    note: {
      en: 'The Creative Scholarship ’25 — solo interactive video installation.',
      ro: 'Bursa The Creative ’25 — instalație video interactivă personală.',
    },
  },
  {
    id: 'tl-2025-2',
    year: '2025',
    category: { en: 'Artist Book / AI', ro: 'Carte de Artist / AI' },
    title: 'Echo. Child',
    location: { en: 'Iași, RO', ro: 'Iași, RO' },
    note: {
      en: 'Hybrid publication pairing family archives with locally trained AI.',
      ro: 'Publicație hibridă între arhiva familială și un model AI local.',
    },
  },
  {
    id: 'tl-2025-3',
    year: '2025',
    category: { en: 'Video Mapping / Video Art', ro: 'Video Mapping / Artă Video' },
    title: 'Ce facem cu ce am moștenit? & Corrupted Life',
    location: { en: 'Dărăbani & Iași', ro: 'Dărăbani & Iași' },
    note: {
      en: 'Civic facade mapping commission and experimental video montage.',
      ro: 'Comision de mapping civic și montaj video experimental.',
    },
  },
  // 2024
  {
    id: 'tl-2024-1',
    year: '2024',
    category: { en: 'Collaborative Installation', ro: 'Instalație Colaborativă' },
    title: 'Aural (w/ Andrei Popovici)',
    location: { en: 'RCW, DATfestX Sibiu & Muzeul „Vasile Pogor”', ro: 'RCW, DATfestX Sibiu & Muzeul „Vasile Pogor”' },
    note: {
      en: 'Debut of audio-reactive spatial collaboration across multiple venues.',
      ro: 'Debutul colaborării spațiale audio-reactive în multiple spații.',
    },
  },
  {
    id: 'tl-2024-2',
    year: '2024',
    category: { en: '3D Visual Art', ro: 'Artă Vizuală 3D' },
    title: 'No Human Flesh',
    location: { en: 'Iași, RO', ro: 'Iași, RO' },
    note: {
      en: 'Speculative 3D series researching post-biological aesthetics.',
      ro: 'Serie 3D speculativă dedicată esteticii post-biologice.',
    },
  },
  {
    id: 'tl-2024-3',
    year: '2024',
    category: { en: 'Milestone / Award', ro: 'Repere / Premiu' },
    title: 'Meta Spark AR — 29M+ Users Milestone',
    location: { en: 'Global', ro: 'Global' },
    note: {
      en: 'Culmination of 6-year AR catalog recognized with Meta’s Global Trendsetter Award.',
      ro: 'Încununarea celor 6 ani de catalog AR premiat cu Global Trendsetter de Meta.',
    },
  },
  // 2023
  {
    id: 'tl-2023-1',
    year: '2023',
    category: { en: 'Education / Research', ro: 'Educație / Cercetare' },
    title: 'UNAGE Iași — Photography & Video Art Research',
    location: { en: 'Iași, RO', ro: 'Iași, RO' },
    note: {
      en: 'Academic foundations bridging analog photography, experimental video, and digital media.',
      ro: 'Baze academice între fotografia analogică, video experimental și media digitală.',
    },
  },
  {
    id: 'tl-2023-2',
    year: '2023',
    category: { en: 'Studio / Community', ro: 'Studio / Comunitate' },
    title: 'Amplified Mind Flow & Independent Visual Practice',
    location: { en: 'Iași, RO', ro: 'Iași, RO' },
    note: {
      en: 'Early direction of live visuals, shader development, and creative tech prototypes.',
      ro: 'Primele direcții de visuals live, shadere și prototipuri de tehnologie creativă.',
    },
  },
];
