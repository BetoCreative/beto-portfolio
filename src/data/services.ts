import type { LocalizedText } from '../i18n/translations';

export type ServiceDiagramKey = 'mapping' | 'stage' | 'interactive' | 'identity';

export interface ServicePillar {
  id: string;
  index: string;
  diagram: ServiceDiagramKey;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
  inquiryPreset: 'commission' | 'stage' | 'exhibition' | 'other';
}

export interface ProcessStep {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'srv-01',
    index: '01',
    diagram: 'mapping',
    title: {
      en: 'Architectural Video Mapping',
      ro: 'Video Mapping Arhitectural',
    },
    description: {
      en: 'Site-specific projection choreography calibrated to heritage monuments, civic facades, and festival landmarks—executed from 3D scan to live show control.',
      ro: 'Coregrafie de proiecție site-specific calibrată pe monumente de patrimoniu, fațade civice și repere de festival — de la scanare 3D la control live.',
    },
    deliverables: [
      { en: 'Facade UV & 3D Mapping', ro: 'Mapping UV & 3D pe Fațadă' },
      { en: 'Narrative Motion Direction', ro: 'Direcție Narativă & Motion' },
      { en: 'Sound-Synced Show Files', ro: 'Fișiere Show Sincronizate Audio' },
    ],
    inquiryPreset: 'commission',
  },
  {
    id: 'srv-02',
    index: '02',
    diagram: 'stage',
    title: {
      en: 'Stage & Theater Video Design',
      ro: 'Design Video pentru Scenă & Teatru',
    },
    description: {
      en: 'Dramaturgical digital scenography, concert live visuals, and responsive playback architectures tailored for theater runs, festivals, and orchestral stages.',
      ro: 'Scenografie digitală dramaturgică, visuals live de concert și sisteme de playback receptive, adaptate pentru teatru, festivaluri și scene orchestrale.',
    },
    deliverables: [
      { en: 'Scenographic Cue Systems', ro: 'Sisteme Scenografice de Cue-uri' },
      { en: 'Live Visual Operation', ro: 'Operare Visuals Live' },
      { en: 'Multi-Surface Playback', ro: 'Playback Multi-Suprafață' },
    ],
    inquiryPreset: 'stage',
  },
  {
    id: 'srv-03',
    index: '03',
    diagram: 'interactive',
    title: {
      en: 'Interactive Installations',
      ro: 'Instalații Interactive',
    },
    description: {
      en: 'Sensor-driven audiovisual environments combining depth cameras, spatial light, and real-time software for museums, galleries, and cultural biennials.',
      ro: 'Medii audiovizuale conduse de senzori, combinând camere de adâncime, lumină spațială și software în timp real pentru muzee, galerii și bienale.',
    },
    deliverables: [
      { en: 'Real-Time Generative Systems', ro: 'Sisteme Generative în Timp Real' },
      { en: 'Sensor & Space Calibration', ro: 'Calibrare Senzori & Spațiu' },
      { en: 'Curatorial Documentation', ro: 'Documentare Curatorială' },
    ],
    inquiryPreset: 'exhibition',
  },
  {
    id: 'srv-04',
    index: '04',
    diagram: 'identity',
    title: {
      en: 'Visual Identity & Creative Tech',
      ro: 'Identitate Vizuală & Tehnologie Creativă',
    },
    description: {
      en: 'Minimalist motion systems, 3D key visuals, AR prototypes, and bespoke creative coding tools crafted for forward-thinking institutions and studios.',
      ro: 'Sisteme minimaliste de motion, vizualuri cheie 3D, prototipuri AR și instrumente custom de creative coding pentru instituții și studiouri vizionare.',
    },
    deliverables: [
      { en: '3D Art Direction & Motion', ro: 'Direcție Artistică 3D & Motion' },
      { en: 'AR & Shader Prototyping', ro: 'Prototipare AR & Shadere' },
      { en: 'Web & Exhibition Graphics', ro: 'Grafică Web & Expozițională' },
    ],
    inquiryPreset: 'other',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: {
      en: 'Concept & Research',
      ro: 'Concept & Cercetare',
    },
    description: {
      en: 'Architectural analysis, curatorial alignment, moodboards, and visual narrative framing grounded in site context and audience flow.',
      ro: 'Analiză arhitecturală, aliniere curatorială, moodboard-uri și structurarea narațiunii vizuale raportate la spațiu și public.',
    },
  },
  {
    step: '02',
    title: {
      en: 'Production & Prototyping',
      ro: 'Producție & Prototipare',
    },
    description: {
      en: 'Iterative 3D pre-visualization, real-time shader development, motion production, and audio-visual cue testing.',
      ro: 'Pre-vizualizare 3D iterativă, dezvoltare de shadere în timp real, producție motion și testare de cue-uri audiovizuale.',
    },
  },
  {
    step: '03',
    title: {
      en: 'Technical Implementation',
      ro: 'Implementare Tehnică',
    },
    description: {
      en: 'On-site projector alignment, sensor calibration, stress-tested playback setup, and live show operation or clean handover.',
      ro: 'Alinierea proiectoarelor la fața locului, calibrarea senzorilor, testarea sistemului de playback și operare live sau predare completă.',
    },
  },
];
