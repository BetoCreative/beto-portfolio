/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO ARCHIVE — BETO [Robert-Emanuel Rusu]
 * ============================================================================
 *
 * HOW TO SWAP PLACEHOLDER MEDIA WITH REAL ASSETS:
 *
 * 1) Drop files into `/public/media/<slug>/` (e.g. `/public/media/feel-the-void/`).
 *
 * 2) Replace `coverImage: null` with a local path or external HTTPS URL:
 *      coverImage: '/media/feel-the-void/cover.jpg',
 *      // or: coverImage: 'https://cdn.example.com/feel-the-void.webp',
 *
 * 3) Replace any `{ type: 'placeholder', ... }` entry inside `media: [...]`:
 *
 *    // Local or remote image
 *    {
 *      type: 'image',
 *      src: '/media/feel-the-void/installation-01.jpg',
 *      alt: { en: 'Gallery view of Feel the Void', ro: 'Vedere din expoziția Feel the Void' },
 *      caption: { en: 'RCW Iași, 2025', ro: 'RCW Iași, 2025' },
 *    },
 *
 *    // Local HTML5 video (.mp4 / .webm) rendered with custom dark controls
 *    {
 *      type: 'video',
 *      src: '/media/surogat/excerpt.mp4',
 *      poster: '/media/surogat/poster.jpg',
 *      caption: { en: 'Documentation excerpt (02:14)', ro: 'Extras documentare (02:14)' },
 *    },
 *
 *    // Privacy-enhanced YouTube embed (16:9 responsive youtube-nocookie iframe)
 *    {
 *      type: 'youtube',
 *      videoId: 'dQw4w9WgXcQ',
 *      title: { en: 'Ziua în care ai voie să visezi — Full Documentation', ro: 'Ziua în care ai voie să visezi — Documentare completă' },
 *      caption: { en: '9-minute architectural projection', ro: 'Proiecție arhitecturală de 9 minute' },
 *    },
 */

import type { Language, LocalizedText } from '../i18n/translations';

export type { Language, LocalizedText };

export type ProjectSection = 'projects' | 'commissions';

export type ProjectCategoryKey =
  | 'installations'
  | 'video-art'
  | 'artist-book'
  | '3d-visual'
  | 'video-mapping'
  | 'stage-design'
  | 'live-visuals'
  | 'ar-experiences';

export type GeometricShape =
  | 'hexagon'
  | 'cube'
  | 'circle'
  | 'diamond'
  | 'prism'
  | 'octahedron'
  | 'rings'
  | 'pyramid';

export interface GeometricPreset {
  shape: GeometricShape;
  rotation?: number;     // Subtle orientation variance (degrees)
  scale?: number;        // Subtle scale variance (0.88–1.08)
  accentLines?: number;  // Internal architectural construction lines
  floorGlow?: number;    // Ambient bottom floor light intensity (0.18–0.38)
}

export type MediaItem =
  | {
      type: 'placeholder';
      preset: GeometricPreset;
      caption?: LocalizedText;
      aspectRatio?: '16/9' | '4/3' | '1/1' | '3/4';
    }
  | {
      type: 'image';
      src: string;
      alt: LocalizedText;
      caption?: LocalizedText;
    }
  | {
      type: 'video';
      src: string;
      poster?: string;
      caption?: LocalizedText;
    }
  | {
      type: 'youtube';
      videoId: string;
      title: LocalizedText;
      caption?: LocalizedText;
    };

export interface ProjectItem {
  id: string;
  slug: string;
  section: ProjectSection;
  title: string;
  year: string;
  sortYear: number;
  category: ProjectCategoryKey;
  categoryLabel: LocalizedText;
  role: LocalizedText;
  location: LocalizedText;
  context?: LocalizedText;
  coverImage: string | null;
  geometricPreset: GeometricPreset;
  summary: LocalizedText;
  concept: {
    en: string[];
    ro: string[];
  };
  media: MediaItem[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'p-01',
    slug: 'identitati-fragmentate',
    section: 'projects',
    title: 'Identități Fragmentate',
    year: '2025–2026',
    sortYear: 2026,
    category: 'installations',
    categoryLabel: {
      en: 'Interactive Video Installation',
      ro: 'Instalație Video Interactivă',
    },
    role: {
      en: 'Concept, Direction & Interactive Systems',
      ro: 'Concept, Regie & Sisteme Interactive',
    },
    location: {
      en: 'Iași & Bucharest, RO',
      ro: 'Iași & București, RO',
    },
    context: {
      en: 'RCW Iași & Bucharest — The Creative Scholarship ’26',
      ro: 'RCW Iași & București — Bursa The Creative ’26',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'cube',
      rotation: -6,
      scale: 1.0,
      accentLines: 5,
      floorGlow: 0.34,
    },
    summary: {
      en: 'A responsive multi-screen video system dissecting how algorithmic profiling fractures and reassembles human presence.',
      ro: 'Un sistem video multi-ecran receptiv care disecă modul în care profilarea algoritmică fragmentează și recompune prezența umană.',
    },
    concept: {
      en: [
        'Identități Fragmentate investigates the contemporary condition of the divided self—simultaneously inhabiting flesh-and-blood space and proliferating as predictive datasets across automated platforms. Inside the installation, visitors trigger real-time capture and slicing routines that refract their silhouette into shifting temporal planes.',
        'Rather than presenting a stable mirror, the software delays, abstracts, and recombines gestures according to spatial proximity. Each viewer temporarily becomes co-author of an unstable portrait where memory, surveillance aesthetics, and synthetic interpolation blur together.',
        'Developed with the support of The Creative Scholarship 2026, the work extends BETO’s ongoing research into posthuman perception, bridging sculptural light architecture with custom generative pipelines.',
      ],
      ro: [
        'Identități Fragmentate investighează condiția contemporană a sinelui divizat — prezent simultan în spațiul fizic și proliferând ca seturi de date predictive în platforme automatizate. În interiorul instalației, vizitatorii declanșează rutine de captură și secționare în timp real care le refractă silueta în planuri temporale instabile.',
        'În locul unei oglinzi stabile, sistemul întârzie, abstractizează și recombină gesturile în funcție de proximitatea spațială. Fiecare privitor devine temporar co-autor al unui portret fluid în care memoria, estetica supravegherii și interpolarea sintetică se suprapun.',
        'Dezvoltată cu sprijinul Bursei The Creative 2026, lucrarea continuă cercetarea lui BETO privind percepția postumană, legând arhitectura sculpturală a luminii de sisteme generative custom.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'cube', rotation: -6, scale: 1.02, accentLines: 5, floorGlow: 0.36 },
        aspectRatio: '16/9',
        caption: { en: 'Primary spatial projection view', ro: 'Vedere principală a proiecției spațiale' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'prism', rotation: 12, scale: 0.94, accentLines: 4, floorGlow: 0.24 },
        aspectRatio: '4/3',
        caption: { en: 'Real-time silhouette segmentation study', ro: 'Studiu de segmentare a siluetei în timp real' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'hexagon', rotation: 0, scale: 0.9, accentLines: 3, floorGlow: 0.22 },
        aspectRatio: '16/9',
        caption: { en: 'Sensor choreography & audience tracking', ro: 'Coregrafie cu senzori și urmărire a publicului' },
      },
    ],
  },
  {
    id: 'p-02',
    slug: 'feel-the-void',
    section: 'projects',
    title: 'Feel the Void',
    year: '2025',
    sortYear: 2025,
    category: 'installations',
    categoryLabel: {
      en: 'Interactive Video Installation',
      ro: 'Instalație Video Interactivă',
    },
    role: {
      en: 'Artist, Creative Technologist & Sound-Reactive Design',
      ro: 'Artist, Creative Technologist & Design Reactiv la Sunet',
    },
    location: {
      en: 'Iași, RO',
      ro: 'Iași, RO',
    },
    context: {
      en: 'RCW Iași & Galeria Aparte — The Creative Scholarship ’25',
      ro: 'RCW Iași & Galeria Aparte — Bursa The Creative ’25',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'circle',
      rotation: 0,
      scale: 1.04,
      accentLines: 4,
      floorGlow: 0.32,
    },
    summary: {
      en: 'A sensory threshold of monochrome light and spatial negative space confronting silence, absence, and mediated attention.',
      ro: 'Un prag senzorial de lumină monocromă și spațiu negativ care confruntă tăcerea, absența și atenția mediată.',
    },
    concept: {
      en: [
        'Feel the Void constructs an austere darkroom environment where absence acts as the primary sculptural medium. Stripped of saturated color and narrative distraction, the installation isolates the subtle tension between bodily stillness and luminous digital interference.',
        'Proximity sensors translate viewer hesitation into minute oscillations across a central projected aperture. The harder one attempts to force a dramatic reaction, the tighter the void closes—rewarding quiet presence with faint structural disclosures.',
        'Awarded The Creative Scholarship 2025 and exhibited across Romanian Creative Week Iași and Galeria Aparte, the piece distills minimal optics into an intimate meditation on hyper-stimulation.',
      ],
      ro: [
        'Feel the Void construiește o cameră obscură austeră în care absența funcționează ca principal mediu sculptural. Lipsită de culoare saturată și distrageri narative, instalația izolează tensiunea subtilă dintre nemișcarea corporală și interferența digitală luminoasă.',
        'Senzorii de proximitate traduc ezitarea privitorului în oscilații fine pe suprafața unei aperturi proiectate central. Cu cât vizitatorul forțează o reacție dramatică, cu atât vidul se restrânge — răsplătind prezența tăcută cu dezvăluiri structurale discrete.',
        'Premiată cu Bursa The Creative 2025 și prezentată la Romanian Creative Week Iași și Galeria Aparte, lucrarea distilează optica minimală într-o meditație intimă asupra hiper-stimulării.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'circle', rotation: 0, scale: 1.05, accentLines: 4, floorGlow: 0.34 },
        aspectRatio: '16/9',
        caption: { en: 'Aperture light chamber at Galeria Aparte', ro: 'Camera luminoasă la Galeria Aparte' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'rings', rotation: 14, scale: 0.96, accentLines: 5, floorGlow: 0.26 },
        aspectRatio: '4/3',
        caption: { en: 'Wavefield response diagram', ro: 'Diagramă de răspuns a câmpului luminos' },
      },
    ],
  },
  {
    id: 'p-03',
    slug: 'aural',
    section: 'projects',
    title: 'Aural',
    year: '2024–2025',
    sortYear: 2025,
    category: 'installations',
    categoryLabel: {
      en: 'Collaborative Interactive Installation',
      ro: 'Instalație Interactivă Colaborativă',
    },
    role: {
      en: 'Co-Creator, Visual Architecture & Interactivity (w/ Andrei Popovici)',
      ro: 'Co-creator, Arhitectură Vizuală & Interactivitate (cu Andrei Popovici)',
    },
    location: {
      en: 'Iași & Sibiu, RO',
      ro: 'Iași & Sibiu, RO',
    },
    context: {
      en: 'RCW Iași, DATfestX Sibiu & Muzeul „Vasile Pogor”',
      ro: 'RCW Iași, DATfestX Sibiu & Muzeul „Vasile Pogor”',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'rings',
      rotation: -12,
      scale: 0.98,
      accentLines: 6,
      floorGlow: 0.28,
    },
    summary: {
      en: 'An audiovisual dialogue with Andrei Popovici translating acoustic resonance and heritage architecture into luminous geometry.',
      ro: 'Un dialog audiovizual cu Andrei Popovici care traduce rezonanța acustică și arhitectura de patrimoniu în geometrie luminoasă.',
    },
    concept: {
      en: [
        'Created in collaboration with Andrei Popovici, Aural treats sound not as accompaniment but as architectural material. Live frequency bands drive procedural vector fields that expand, fracture, and breathe in tight synchronization with room acoustics.',
        'Across its iterations—from Romanian Creative Week to DATfestX Sibiu and the historic interiors of Muzeul „Vasile Pogor”—the installation reconfigures its geometry to honor each host space’s physical proportions and memory.',
        'Audience movement subtly perturbs the harmonic loop, transforming passive listening into a shared spatial instrument suspended between analog resonance and real-time computation.',
      ],
      ro: [
        'Realizată în colaborare cu Andrei Popovici, Aural tratează sunetul nu ca acompaniament, ci ca material arhitectural. Benzile de frecvență în timp real modelează câmpuri vectoriale procedurale care se extind, se fracturează și respiră în sincron cu acustica spațiului.',
        'Pe parcursul iterațiilor sale — de la Romanian Creative Week la DATfestX Sibiu și interioarele istorice ale Muzeului „Vasile Pogor” — instalația își reconfigurează geometria pentru a dialoga cu proporțiile și memoria fiecărui loc.',
        'Mișcarea publicului perturbă subtil bucla armonică, transformând ascultarea pasivă într-un instrument spațial comun, suspendat între rezonanța analogică și calculul în timp real.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'rings', rotation: -12, scale: 1.0, accentLines: 6, floorGlow: 0.3 },
        aspectRatio: '16/9',
        caption: { en: 'Resonance rings study — RCW edition', ro: 'Studiu inele de rezonanță — ediția RCW' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'octahedron', rotation: 8, scale: 0.92, accentLines: 4, floorGlow: 0.22 },
        aspectRatio: '4/3',
        caption: { en: 'Site adaptation at Muzeul „Vasile Pogor”', ro: 'Adaptare spațială la Muzeul „Vasile Pogor”' },
      },
    ],
  },
  {
    id: 'p-04',
    slug: 'echo-child',
    section: 'projects',
    title: 'Echo. Child',
    year: '2025',
    sortYear: 2025,
    category: 'artist-book',
    categoryLabel: {
      en: 'Hybrid Artist Book',
      ro: 'Carte de Artist Hibridă',
    },
    role: {
      en: 'Author, Archival Curation, Local AI & Editorial Design',
      ro: 'Autor, Curatoriat Arhivă, AI Local & Design Editorial',
    },
    location: {
      en: 'Iași, RO',
      ro: 'Iași, RO',
    },
    context: {
      en: 'Personal Archive + Locally Trained AI Model',
      ro: 'Arhivă Personală + Model AI Antrenat Local',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'diamond',
      rotation: 0,
      scale: 0.96,
      accentLines: 5,
      floorGlow: 0.25,
    },
    summary: {
      en: 'A printed and algorithmic archive where childhood photographs converse with locally trained generative memory.',
      ro: 'O arhivă tipărită și algoritmică în care fotografiile din copilărie dialoghează cu o memorie generativă antrenată local.',
    },
    concept: {
      en: [
        'Echo. Child pairs analog family photographs with synthetic reconstructions generated by an offline, locally trained AI model fed exclusively on the artist’s personal archive. By refusing cloud datasets, the work turns machine learning into an intimate, closed-loop chamber of remembrance.',
        'Laid out as a minimalist hybrid artist book, genuine grain sits opposite hallucinated faces, missing corners, and poetic textual fragments. The physical binding forces slow, tactile scrutiny of where lived memory ends and probabilistic fabrication begins.',
        'Rather than staging a spectacle about technology, Echo. Child reads as a quiet autopsy of nostalgia—asking what remains authentic when our earliest recollections can be infinitely extrapolated.',
      ],
      ro: [
        'Echo. Child asociază fotografii analogice de familie cu reconstrucții sintetice generate de un model AI antrenat exclusiv offline, pe arhiva personală a artistului. Refuzând seturile de date din cloud, lucrarea transformă învățarea automată într-o cameră intimă de reamintire.',
        'Concepută ca o carte de artist hibridă și minimalistă, granulația reală coexistă cu chipuri halucinate, colțuri lipsă și fragmente poetice de text. Legarea fizică invită la o lectură lentă și tactilă asupra graniței dintre memoria trăită și fabricația probabilistică.',
        'Departe de spectacolul tehnologic, Echo. Child se citește ca o autopsie tăcută a nostalgiei — întrebând ce rămâne autentic atunci când primele amintiri pot fi extrapolate la infinit.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'diamond', rotation: 0, scale: 0.98, accentLines: 5, floorGlow: 0.26 },
        aspectRatio: '3/4',
        caption: { en: 'Archival spread & monochrome plates', ro: 'Deschidere de arhivă și planșe monocrome' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'hexagon', rotation: 15, scale: 0.92, accentLines: 4, floorGlow: 0.2 },
        aspectRatio: '16/9',
        caption: { en: 'Local latent interpolation sequence', ro: 'Secvență de interpolare latentă locală' },
      },
    ],
  },
  {
    id: 'p-05',
    slug: 'surogat',
    section: 'projects',
    title: 'Surogat',
    year: '2026',
    sortYear: 2026,
    category: 'installations',
    categoryLabel: {
      en: 'Video Installation',
      ro: 'Instalație Video',
    },
    role: {
      en: 'Concept, Video Direction & Spatial Staging',
      ro: 'Concept, Regie Video & Scenografie Spațială',
    },
    location: {
      en: 'Dărăbani, RO',
      ro: 'Dărăbani, RO',
    },
    context: {
      en: 'Between Gaps — Zilele Nordului',
      ro: 'Between Gaps — Zilele Nordului',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'hexagon',
      rotation: -4,
      scale: 1.0,
      accentLines: 6,
      floorGlow: 0.3,
    },
    summary: {
      en: 'A site-responsive video installation staged inside the Between Gaps program, examining emotional substitutes and deferred presence.',
      ro: 'O instalație video site-responsive prezentată în cadrul programului Between Gaps, examinând substitutele emoționale și prezența amânată.',
    },
    concept: {
      en: [
        'Presented within the Between Gaps curatorial framework at Zilele Nordului in Dărăbani, Surogat addresses the quiet rituals people invent to fill emotional, geographic, and generational absences.',
        'Projected across layered translucent planes, looped video fragments refuse clean resolution—shifting slightly out of phase until the viewer perceives the image as an echo or stand-in for an unreachable original.',
        'Positioned inside an unconventional non-museum setting, the work invites both local audiences and visiting curators into a stark yet empathetic encounter with contemporary longing.',
      ],
      ro: [
        'Prezentată în cadrul curatorial Between Gaps la Zilele Nordului din Dărăbani, Surogat abordează ritualurile tăcute pe care oamenii le inventează pentru a umple absențe emoționale, geografice și generaționale.',
        'Proiectate pe planuri translucide suprapuse, fragmentele video în buclă refuză o rezoluție clară — defazându-se subtil până când privitorul percepe imaginea ca pe un ecou al unui original inaccesibil.',
        'Amplă într-un spațiu neconvențional din afara circuitului muzeal clasic, lucrarea invită publicul local și curatorii la o întâlnire sobră, dar empatică, cu dorul contemporan.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'hexagon', rotation: -4, scale: 1.02, accentLines: 6, floorGlow: 0.32 },
        aspectRatio: '16/9',
        caption: { en: 'Installation frame — Between Gaps, Dărăbani', ro: 'Cadru instalație — Between Gaps, Dărăbani' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'pyramid', rotation: 0, scale: 0.9, accentLines: 4, floorGlow: 0.22 },
        aspectRatio: '4/3',
        caption: { en: 'Translucent screen geometry', ro: 'Geometria ecranelor translucide' },
      },
    ],
  },
  {
    id: 'p-06',
    slug: 'corrupted-life',
    section: 'projects',
    title: 'Corrupted Life',
    year: '2025',
    sortYear: 2025,
    category: 'video-art',
    categoryLabel: {
      en: 'Experimental Video Montage',
      ro: 'Montaj Video Experimental',
    },
    role: {
      en: 'Direction, Editing & Datamosh Processing',
      ro: 'Regie, Montaj & Procesare Datamosh',
    },
    location: {
      en: 'Iași, RO',
      ro: 'Iași, RO',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'prism',
      rotation: 9,
      scale: 0.96,
      accentLines: 5,
      floorGlow: 0.26,
    },
    summary: {
      en: 'A rhythmic experimental montage turning compression artifacts and broken memory streams into visceral visual syntax.',
      ro: 'Un montaj experimental ritmic care transformă artefactele de compresie și fluxurile corupte de memorie în sintaxă vizuală viscerală.',
    },
    concept: {
      en: [
        'Corrupted Life treats digital decay as an honest portrait of contemporary experience. Everyday documentary footage is systematically pushed past codec tolerances until faces, gestures, and environments bleed across broken motion vectors.',
        'Edited with sharp structural restraint, the piece alternates between near-clinical calm and sudden bursts of compression collapse—mirroring the psychological fatigue of constant connectivity.',
      ],
      ro: [
        'Corrupted Life tratează degradarea digitală ca pe un portret onest al experienței contemporane. Imagini documentare cotidiene sunt împinse sistematic dincolo de toleranțele codec-ului până când chipurile, gesturile și spațiile se topesc în vectori de mișcare fracturați.',
        'Montată cu rigoare structurală, lucrarea alternează între un calm aproape clinic și rupturi bruște de compresie — oglindind oboseala psihologică a conectivității continue.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'prism', rotation: 9, scale: 0.98, accentLines: 5, floorGlow: 0.28 },
        aspectRatio: '16/9',
        caption: { en: 'Still — frame drift sequence', ro: 'Cadru — secvență de derivă digitală' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'cube', rotation: 18, scale: 0.88, accentLines: 3, floorGlow: 0.2 },
        aspectRatio: '16/9',
        caption: { en: 'Codec collapse study', ro: 'Studiu de colaps codec' },
      },
    ],
  },
  {
    id: 'p-07',
    slug: 'no-human-flesh',
    section: 'projects',
    title: 'No Human Flesh',
    year: '2024',
    sortYear: 2024,
    category: '3d-visual',
    categoryLabel: {
      en: '3D Visual Art',
      ro: 'Artă Vizuală 3D',
    },
    role: {
      en: '3D Artist, Look Development & Lighting',
      ro: 'Artist 3D, Look Development & Iluminare',
    },
    location: {
      en: 'Iași, RO',
      ro: 'Iași, RO',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'octahedron',
      rotation: -10,
      scale: 1.0,
      accentLines: 4,
      floorGlow: 0.3,
    },
    summary: {
      en: 'A speculative 3D visual series imagining post-biological form through stark chiaroscuro and synthetic anatomy.',
      ro: 'O serie vizuală 3D speculativă care imaginează forma post-biologică prin clarobscur sobru și anatomie sintetică.',
    },
    concept: {
      en: [
        'No Human Flesh explores posthuman embodiment by replacing organic skin with chrome, frosted glass, and sculptural voids. Rendered under stark directional lighting, each composition echoes classical studio portraiture while denying any trace of living warmth.',
        'The series laid foundational aesthetic principles that continue to inform BETO’s later interactive installations and stage visual systems—where precision geometry carries emotional weight.',
      ],
      ro: [
        'No Human Flesh explorează corporalitatea postumană înlocuind pielea organică cu crom, sticlă mată și vid sculptural. Randată sub o iluminare direcțională tăioasă, fiecare compoziție amintește de portretul clasic de studio, dar refuză orice urmă de căldură biologică.',
        'Seria a stabilit principii estetice fundamentale care continuă să modeleze instalațiile interactive și sistemele vizuale scenice ulterioare ale lui BETO — unde geometria precisă poartă încărcătură emoțională.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'octahedron', rotation: -10, scale: 1.04, accentLines: 4, floorGlow: 0.32 },
        aspectRatio: '1/1',
        caption: { en: 'Render study I — synthetic shell', ro: 'Studiu de randare I — carcasă sintetică' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'pyramid', rotation: 6, scale: 0.94, accentLines: 5, floorGlow: 0.24 },
        aspectRatio: '16/9',
        caption: { en: 'Render study II — chiaroscuro lighting test', ro: 'Studiu de randare II — test de iluminare clarobscur' },
      },
    ],
  },
];

export const COMMISSIONS: ProjectItem[] = [
  {
    id: 'c-01',
    slug: 'ziua-in-care-ai-voie-sa-visezi',
    section: 'commissions',
    title: 'Ziua în care ai voie să visezi',
    year: '2026',
    sortYear: 2026,
    category: 'video-mapping',
    categoryLabel: {
      en: 'Architectural Video Mapping (9 min)',
      ro: 'Video Mapping Arhitectural (9 min)',
    },
    role: {
      en: 'Creative Direction, 3D Mapping & Show Production',
      ro: 'Direcție Creativă, Mapping 3D & Producție',
    },
    location: {
      en: 'Dărăbani, RO',
      ro: 'Dărăbani, RO',
    },
    context: {
      en: 'Zilele Nordului — Amplified Mind Flow (AMF) & Inițiativa CADRU',
      ro: 'Zilele Nordului — Amplified Mind Flow (AMF) & Inițiativa CADRU',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'pyramid',
      rotation: 0,
      scale: 1.04,
      accentLines: 6,
      floorGlow: 0.36,
    },
    summary: {
      en: 'A nine-minute narrative architectural projection transforming a civic landmark into a collective dreamscape for Zilele Nordului.',
      ro: 'O proiecție arhitecturală narativă de nouă minute care transformă o clădire emblematică într-un peisaj colectiv de vis la Zilele Nordului.',
    },
    concept: {
      en: [
        'Produced jointly by Amplified Mind Flow (AMF) and Inițiativa CADRU for Zilele Nordului in Dărăbani, this nine-minute architectural video mapping piece reimagines the facade as a breathing portal of civic imagination.',
        'Every cornice, window axis, and vertical column was digitally surveyed to anchor kinetic light typography, painterly transitions, and synchronized sound design—moving seamlessly from intimate childhood motifs to monumental geometric crescendos.',
      ],
      ro: [
        'Produsă împreună de Amplified Mind Flow (AMF) și Inițiativa CADRU pentru Zilele Nordului din Dărăbani, această lucrare de video mapping arhitectural de nouă minute reimaginează fațada ca un portal viu al imaginației colective.',
        'Fiecare cornișă, ax al ferestrelor și coloană verticală a fost cartografiată digital pentru a ancora tipografie cinetică luminoasă, tranziții fluide și design sonor sincronizat — trecând firesc de la motive intime la crescendo-uri geometrice monumentale.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'pyramid', rotation: 0, scale: 1.05, accentLines: 6, floorGlow: 0.36 },
        aspectRatio: '16/9',
        caption: { en: 'Full facade calibration frame (9 min)', ro: 'Cadru calibrare fațadă completă (9 min)' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'hexagon', rotation: 0, scale: 0.94, accentLines: 5, floorGlow: 0.28 },
        aspectRatio: '16/9',
        caption: { en: 'Sequence II — luminous architecture', ro: 'Secvența II — arhitectură luminoasă' },
      },
    ],
  },
  {
    id: 'c-02',
    slug: 'common-borders',
    section: 'commissions',
    title: 'Common Borders',
    year: '2026',
    sortYear: 2026,
    category: 'video-mapping',
    categoryLabel: {
      en: 'Architectural Video Mapping',
      ro: 'Video Mapping Arhitectural',
    },
    role: {
      en: 'Lead Artist & Video Mapping Direction',
      ro: 'Artist Principal & Direcție Video Mapping',
    },
    location: {
      en: 'Botoșani, RO',
      ro: 'Botoșani, RO',
    },
    context: {
      en: 'Casa „Văsescu” — Amplified Mind Flow (AMF)',
      ro: 'Casa „Văsescu” — Amplified Mind Flow (AMF)',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'cube',
      rotation: 8,
      scale: 0.98,
      accentLines: 4,
      floorGlow: 0.3,
    },
    summary: {
      en: 'Site-specific architectural projection on the historic facade of Casa „Văsescu”, meditating on shared geography and porous thresholds.',
      ro: 'Proiecție arhitecturală site-specific pe fațada istorică a Casei „Văsescu”, o meditație asupra geografiei comune și a pragurilor poroase.',
    },
    concept: {
      en: [
        'Commissioned for the historic Casa „Văsescu” in Botoșani and produced via Amplified Mind Flow (AMF), Common Borders treats heritage stone as an active membrane connecting neighboring communities.',
        'Crisp light grids trace the building’s symmetries before dissolving into organic cartographic lines, turning architectural boundaries into points of dialogue and reflection.',
      ],
      ro: [
        'Comandată pentru monumentala Casă „Văsescu” din Botoșani și realizată prin Amplified Mind Flow (AMF), Common Borders tratează zidul de patrimoniu ca pe o membrană vie care conectează comunități învecinate.',
        'Rețele precise de lumină urmăresc simetriile clădirii înainte de a se dizolva în linii cartografice organice, transformând granițele arhitecturale în puncte de dialog și reflecție.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'cube', rotation: 8, scale: 1.0, accentLines: 4, floorGlow: 0.32 },
        aspectRatio: '16/9',
        caption: { en: 'Facade test grid — Casa „Văsescu”', ro: 'Grilă test fațadă — Casa „Văsescu”' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'diamond', rotation: 0, scale: 0.92, accentLines: 4, floorGlow: 0.24 },
        aspectRatio: '4/3',
        caption: { en: 'Boundary dissolution chapter', ro: 'Capitolul dizolvării granițelor' },
      },
    ],
  },
  {
    id: 'c-03',
    slug: 'ce-facem-cu-ce-am-mostenit',
    section: 'commissions',
    title: 'Ce facem cu ce am moștenit?',
    year: '2025',
    sortYear: 2025,
    category: 'video-mapping',
    categoryLabel: {
      en: 'Architectural Video Mapping',
      ro: 'Video Mapping Arhitectural',
    },
    role: {
      en: 'Visual Direction, Mapping & Archive Integration',
      ro: 'Direcție Vizuală, Mapping & Integrare Arhivă',
    },
    location: {
      en: 'Dărăbani, RO',
      ro: 'Dărăbani, RO',
    },
    context: {
      en: 'Casa de Cultură „Theodor Balș” — Amplified Mind Flow (AMF)',
      ro: 'Casa de Cultură „Theodor Balș” — Amplified Mind Flow (AMF)',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'hexagon',
      rotation: 12,
      scale: 1.0,
      accentLines: 5,
      floorGlow: 0.28,
    },
    summary: {
      en: 'A luminous civic inquiry projected onto Casa de Cultură „Theodor Balș”, confronting cultural memory and contemporary stewardship.',
      ro: 'O interogație civică luminoasă proiectată pe Casa de Cultură „Theodor Balș”, confruntând memoria culturală și responsabilitatea prezentului.',
    },
    concept: {
      en: [
        'Projected across the brutalist-classic exterior of Casa de Cultură „Theodor Balș” in Dărăbani, this AMF commission pairs archival references with bold geometric choreography.',
        'Rather than offering nostalgic ornament, the piece confronts audiences with a direct civic question: how do emerging generations reinterpret, repair, and carry forward the cultural infrastructure they inherit?',
      ],
      ro: [
        'Proiectată pe fațada Casei de Cultură „Theodor Balș” din Dărăbani, această lucrare AMF îmbină referințe de arhivă cu o coregrafie geometrică fermă.',
        'În locul unui ornament nostalgic, proiecția adresează publicului o întrebare civică directă: cum reinterpretează, repară și duc mai departe noile generații infrastructura culturală moștenită?',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'hexagon', rotation: 12, scale: 1.02, accentLines: 5, floorGlow: 0.3 },
        aspectRatio: '16/9',
        caption: { en: 'Public screening view — Dărăbani', ro: 'Vedere proiecție publică — Dărăbani' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'cube', rotation: -8, scale: 0.9, accentLines: 3, floorGlow: 0.22 },
        aspectRatio: '16/9',
        caption: { en: 'Typography & architectural rhythm', ro: 'Tipografie și ritm arhitectural' },
      },
    ],
  },
  {
    id: 'c-04',
    slug: 'bereal',
    section: 'commissions',
    title: '#BEREAL',
    year: '2025–2026',
    sortYear: 2026,
    category: 'stage-design',
    categoryLabel: {
      en: 'Stage Video Design',
      ro: 'Design Video Scenic',
    },
    role: {
      en: 'Stage Video Designer & Real-Time Cue System',
      ro: 'Designer Video Scenic & Sistem Cue în Timp Real',
    },
    location: {
      en: 'Sibiu, RO',
      ro: 'Sibiu, RO',
    },
    context: {
      en: 'Sala CAVAS — DATfestX & FITS 2026',
      ro: 'Sala CAVAS — DATfestX & FITS 2026',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'diamond',
      rotation: -10,
      scale: 1.02,
      accentLines: 6,
      floorGlow: 0.34,
    },
    summary: {
      en: 'Performative video scenography questioning hyper-visibility and curated authenticity on the contemporary stage.',
      ro: 'Scenografie video performativă care interoghează hiper-vizibilitatea și autenticitatea regizată pe scena contemporană.',
    },
    concept: {
      en: [
        'Staged at Sala CAVAS in Sibiu and featured across DATfestX and FITS 2026, #BEREAL integrates projected video architecture as an active dramaturgical performer.',
        'Live UI framing, stark monochrome feeds, and rhythmic cue transitions mirror the compulsive urgency of social verification platforms—amplifying the tension between backstage vulnerability and public persona.',
      ],
      ro: [
        'Prezentat la Sala CAVAS din Sibiu și selectat în cadrul DATfestX și FITS 2026, #BEREAL integrează arhitectura video proiectată ca un performer dramaturgic activ.',
        'Cadre inspirate din interfețe live, fluxuri monocrome tăioase și tranziții ritmice oglindesc urgența compulsivă a platformelor de validare socială — amplificând tensiunea dintre vulnerabilitatea din culise și persona publică.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'diamond', rotation: -10, scale: 1.02, accentLines: 6, floorGlow: 0.34 },
        aspectRatio: '16/9',
        caption: { en: 'Stage projection plot — Sala CAVAS', ro: 'Plan proiecție scenică — Sala CAVAS' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'prism', rotation: -6, scale: 0.94, accentLines: 4, floorGlow: 0.24 },
        aspectRatio: '4/3',
        caption: { en: 'Live feed compositing cue', ro: 'Compoziție live feed scenic' },
      },
    ],
  },
  {
    id: 'c-05',
    slug: 'libera',
    section: 'commissions',
    title: 'LIBERĂ',
    year: '2026',
    sortYear: 2026,
    category: 'stage-design',
    categoryLabel: {
      en: 'Assistant Video Design',
      ro: 'Asistent Design Video',
    },
    role: {
      en: 'Assistant Video Designer & Playback Technical Setup',
      ro: 'Asistent Designer Video & Configurare Tehnică Playback',
    },
    location: {
      en: 'Chișinău, MD',
      ro: 'Chișinău, MD',
    },
    context: {
      en: 'Teatrul MADE, Chișinău',
      ro: 'Teatrul MADE, Chișinău',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'circle',
      rotation: 0,
      scale: 0.94,
      accentLines: 5,
      floorGlow: 0.26,
    },
    summary: {
      en: 'Supporting theatrical video design and technical playback execution for the production LIBERĂ at Teatrul MADE.',
      ro: 'Asistență de design video teatral și execuție tehnică de playback pentru spectacolul LIBERĂ la Teatrul MADE.',
    },
    concept: {
      en: [
        'Produced for Teatrul MADE in Chișinău, LIBERĂ required tight synchronization between atmospheric video cues, performer pacing, and intimate stage lighting.',
        'Working as assistant video designer, BETO contributed to visual adaptation, cue-sheet structuring, and on-site technical calibration to ensure reliable, emotionally resonant playback throughout the run.',
      ],
      ro: [
        'Produs pentru Teatrul MADE din Chișinău, spectacolul LIBERĂ a necesitat o sincronizare fină între cue-urile video atmosferice, ritmul actorilor și iluminarea scenică intimă.',
        'În rolul de asistent designer video, BETO a contribuit la adaptarea vizuală, structurarea cue-urilor și calibrarea tehnică la fața locului pentru o redare stabilă și expresivă pe parcursul reprezentațiilor.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'circle', rotation: 0, scale: 0.96, accentLines: 5, floorGlow: 0.26 },
        aspectRatio: '16/9',
        caption: { en: 'Stage cue visual — Teatrul MADE', ro: 'Vizual scenic — Teatrul MADE' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'rings', rotation: 8, scale: 0.9, accentLines: 3, floorGlow: 0.2 },
        aspectRatio: '4/3',
        caption: { en: 'Technical cue sheet overview', ro: 'Structură tehnică de cue-uri' },
      },
    ],
  },
  {
    id: 'c-06',
    slug: 'the-addams-family-young-at-part',
    section: 'commissions',
    title: 'The Addams Family young@part',
    year: '2026',
    sortYear: 2026,
    category: 'stage-design',
    categoryLabel: {
      en: 'Stage Video Design',
      ro: 'Design Video Scenic',
    },
    role: {
      en: 'Stage Video Designer & Scenic Animation',
      ro: 'Designer Video Scenic & Animație',
    },
    location: {
      en: 'Galați, RO',
      ro: 'Galați, RO',
    },
    context: {
      en: 'Universitatea „Dunărea de Jos”, Galați',
      ro: 'Universitatea „Dunărea de Jos”, Galați',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'octahedron',
      rotation: 4,
      scale: 0.96,
      accentLines: 5,
      floorGlow: 0.27,
    },
    summary: {
      en: 'Stylized gothic digital scenography engineered for fast theatrical scene changes and crisp ensemble readability.',
      ro: 'Scenografie digitală gotică stilizată, concepută pentru schimbări rapide de decor și lizibilitate impecabilă a ansamblului.',
    },
    concept: {
      en: [
        'For the academic musical production at Universitatea „Dunărea de Jos” in Galați, BETO crafted a cohesive suite of animated backdrops and atmospheric transitions balancing playful gothic geometry with practical lighting contrast.',
        'The modular projection pipeline enabled rapid scene shifts while keeping the visual language disciplined so actors and choreography remained the unmistakable focal point.',
      ],
      ro: [
        'Pentru producția muzicală universitară de la Universitatea „Dunărea de Jos” din Galați, BETO a realizat o suită coerentă de fundaluri animate și tranziții atmosferice, echilibrând geometria gotică ludică cu un contrast practic al luminii.',
        'Pipeline-ul modular de proiecție a permis schimbări rapide între acte, păstrând limbajul vizual disciplinat astfel încât actorii și coregrafia să rămână punctul central.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'octahedron', rotation: 4, scale: 0.98, accentLines: 5, floorGlow: 0.28 },
        aspectRatio: '16/9',
        caption: { en: 'Act I architectural backdrop frame', ro: 'Cadru fundal arhitectural Actul I' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'pyramid', rotation: -5, scale: 0.9, accentLines: 4, floorGlow: 0.2 },
        aspectRatio: '16/9',
        caption: { en: 'Lighting & projection depth test', ro: 'Test adâncime lumină și proiecție' },
      },
    ],
  },
  {
    id: 'c-07',
    slug: 'classix-live-visuals',
    section: 'commissions',
    title: 'Classix Live Visuals (Rhapsody in Green / Trick or Trill)',
    year: '2026',
    sortYear: 2026,
    category: 'live-visuals',
    categoryLabel: {
      en: 'Live Visuals & Operator',
      ro: 'Visuals Live & Operator',
    },
    role: {
      en: 'Live Visual Artist & Real-Time Operator',
      ro: 'Artist Visuals Live & Operator în Timp Real',
    },
    location: {
      en: 'Bucharest & Iași, RO',
      ro: 'București & Iași, RO',
    },
    context: {
      en: 'Classix — Rhapsody in Green / Trick or Trill',
      ro: 'Classix — Rhapsody in Green / Trick or Trill',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'rings',
      rotation: 10,
      scale: 1.02,
      accentLines: 6,
      floorGlow: 0.34,
    },
    summary: {
      en: 'Real-time reactive concert visuals performed alongside live classical ensembles across Bucharest and Iași.',
      ro: 'Visuals de concert reactive în timp real, operate live alături de ansambluri clasice în București și Iași.',
    },
    concept: {
      en: [
        'Performed live for the Classix concert series (Rhapsody in Green and Trick or Trill) in Bucharest and Iași, the visual system responds musically to orchestral dynamics rather than relying on locked pre-rendered loops.',
        'Operated directly from the booth alongside lighting cues, luminous geometric textures unfold in counterpoint with phrasing, silence, and crescendos—bridging classical concert etiquette with contemporary new media sensitivity.',
      ],
      ro: [
        'Interpretate live în cadrul seriei de concerte Classix (Rhapsody in Green și Trick or Trill) din București și Iași, vizualurile răspund muzical dinamicii orchestrale, fără a depinde de bucle fixe pre-randate.',
        'Operate direct din regie alături de cue-urile de lumină, texturile geometrice luminoase se desfășoară în contrapunct cu frazarea, pauzele și crescendo-urile — unind concertul clasic cu sensibilitatea new media contemporană.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'rings', rotation: 10, scale: 1.04, accentLines: 6, floorGlow: 0.36 },
        aspectRatio: '16/9',
        caption: { en: 'Rhapsody in Green — concert stage visual', ro: 'Rhapsody in Green — vizual scenic de concert' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'prism', rotation: -12, scale: 0.94, accentLines: 4, floorGlow: 0.24 },
        aspectRatio: '16/9',
        caption: { en: 'Trick or Trill — real-time generative layer', ro: 'Trick or Trill — strat generativ în timp real' },
      },
    ],
  },
  {
    id: 'c-08',
    slug: 'meta-spark-ar-experiences',
    section: 'commissions',
    title: 'Meta Spark AR Experiences',
    year: '2018–2024',
    sortYear: 2024,
    category: 'ar-experiences',
    categoryLabel: {
      en: 'AR Development',
      ro: 'Dezvoltare AR',
    },
    role: {
      en: 'AR Creator, 3D Look Dev & Shader Engineering',
      ro: 'Creator AR, Look Dev 3D & Inginerie Shadere',
    },
    location: {
      en: 'Global (29M+ Users)',
      ro: 'Global (29M+ Utilizatori)',
    },
    context: {
      en: 'Global Trendsetter Award by Meta',
      ro: 'Premiul Global Trendsetter acordat de Meta',
    },
    coverImage: null,
    geometricPreset: {
      shape: 'prism',
      rotation: -8,
      scale: 1.04,
      accentLines: 5,
      floorGlow: 0.35,
    },
    summary: {
      en: 'Six years of custom augmented reality lenses and spatial shaders reaching over 29 million users worldwide.',
      ro: 'Șase ani de lentile de realitate augmentată și shadere spațiale personalizate, cu peste 29 de milioane de utilizatori globali.',
    },
    concept: {
      en: [
        'Between 2018 and 2024, BETO designed, coded, and shipped an expansive catalog of interactive Meta Spark AR experiences combining real-time face tracking, custom GLSL/patch shaders, and editorial lighting—surpassing 29 million organic uses globally.',
        'Recognized with the Global Trendsetter Award by Meta, this body of work honed the strict mobile performance discipline and human-centered interaction instincts that now anchor BETO’s architectural and theatrical commissions.',
      ],
      ro: [
        'Între 2018 și 2024, BETO a proiectat, programat și lansat un catalog amplu de experiențe interactive Meta Spark AR, combinând face tracking în timp real, shadere custom și iluminare editorială — depășind 29 de milioane de utilizări organice la nivel global.',
        'Recunoscută cu premiul Global Trendsetter acordat de Meta, această activitate a format disciplina strictă de performanță și intuiția interactivă care stau astăzi la baza comisioanelor sale arhitecturale și teatrale.',
      ],
    },
    media: [
      {
        type: 'placeholder',
        preset: { shape: 'prism', rotation: -8, scale: 1.05, accentLines: 5, floorGlow: 0.34 },
        aspectRatio: '1/1',
        caption: { en: 'Real-time shader architecture archive', ro: 'Arhivă arhitectură shadere în timp real' },
      },
      {
        type: 'placeholder',
        preset: { shape: 'diamond', rotation: 16, scale: 0.92, accentLines: 4, floorGlow: 0.24 },
        aspectRatio: '4/3',
        caption: { en: 'Global Trendsetter Award — 29M+ users', ro: 'Premiul Global Trendsetter — 29M+ utilizatori' },
      },
    ],
  },
];

export const ALL_WORKS: ProjectItem[] = [...PROJECTS, ...COMMISSIONS];

export function getItemsBySection(section: ProjectSection): ProjectItem[] {
  return section === 'projects' ? PROJECTS : COMMISSIONS;
}

export function getItemBySlug(section: ProjectSection, slug: string): ProjectItem | undefined {
  return getItemsBySection(section).find((item) => item.slug === slug);
}

export function getNextItem(section: ProjectSection, currentSlug: string): ProjectItem {
  const list = getItemsBySection(section);
  const index = list.findIndex((item) => item.slug === currentSlug);
  if (index === -1 || index === list.length - 1) {
    return list[0];
  }
  return list[index + 1];
}

export function getCategoryCounts(items: ProjectItem[]): Array<{ key: ProjectCategoryKey; count: number }> {
  const counts = new Map<ProjectCategoryKey, number>();
  for (const item of items) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([key, count]) => ({ key, count }));
}

export function formatCounter(num: number): string {
  return String(num).padStart(2, '0');
}
