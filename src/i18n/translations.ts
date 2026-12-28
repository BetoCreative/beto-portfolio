export type Language = 'en' | 'ro';

export interface LocalizedText {
  en: string;
  ro: string;
}

export interface Translations {
  meta: {
    siteTitle: string;
    homeDescription: string;
    projectsDescription: string;
    commissionsDescription: string;
    servicesDescription: string;
    aboutDescription: string;
    contactDescription: string;
  };
  nav: {
    projects: string;
    commissions: string;
    services: string;
    about: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    primaryNavAria: string;
    mobileNavAria: string;
    languageSwitcherAria: string;
  };
  home: {
    roleBracket: string;
    tagline: string;
    scrollCue: string;
    phaseNote: string;
    rootLabel: string;
    treeHint: string;
    sectionsNavAria: string;
    nodes: {
      projects: { label: string; subtitle: string };
      commissions: { label: string; subtitle: string };
      services: { label: string; subtitle: string };
      about: { label: string; subtitle: string };
      contact: { label: string; subtitle: string };
    };
  };
  gallery: {
    projectsEyebrow: string;
    projectsTitle: string;
    projectsSubtitle: string;
    commissionsEyebrow: string;
    commissionsTitle: string;
    commissionsSubtitle: string;
    overview: string;
    index: string;
    all: string;
    categories: {
      installations: string;
      'video-art': string;
      'artist-book': string;
      '3d-visual': string;
      'video-mapping': string;
      'stage-design': string;
      'live-visuals': string;
      'ar-experiences': string;
    };
    tableHeaders: {
      year: string;
      project: string;
      category: string;
      location: string;
    };
    overviewPhaseNotice: {
      eyebrow: string;
      title: string;
      body: string;
      switchCta: string;
    };
    carouselHint: string;
    openEntry: string;
    prevLabel: string;
    nextLabel: string;
    viewModeAria: string;
    categoryFiltersAria: string;
    carouselAriaSuffix: string;
    emptyState: string;
  };
  detail: {
    backToProjects: string;
    backToCommissions: string;
    role: string;
    year: string;
    location: string;
    context: string;
    concept: string;
    mediaGalleryLabel: string;
    mediaPlaceholderNote: string;
    figureLabel: string;
    primaryPlateLabel: string;
    videoFallbackLabel: string;
    seekTimelineAria: string;
    playVideo: string;
    pauseVideo: string;
    muteVideo: string;
    unmuteVideo: string;
    fullscreenVideo: string;
    nextProject: string;
    nextCommission: string;
    notFoundTitle: string;
    notFoundBody: string;
  };
  services: {
    eyebrow: string;
    title: string;
    introPrefix: string;
    introHighlight: string;
    introSuffix: string;
    deliverablesLabel: string;
    processEyebrow: string;
    processTitle: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bioLabel: string;
    awardsEyebrow: string;
    awardsTitle: string;
    timelineEyebrow: string;
    timelineTitle: string;
    timelineTabsAria: string;
    downloadCv: string;
    cvNotice: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directLabel: string;
    emailLabel: string;
    phoneLabel: string;
    socialLabel: string;
    locationLabel: string;
    locationValue: string;
    availabilityValue: string;
    copy: string;
    copied: string;
    formLabel: string;
    fields: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      inquiryType: string;
      message: string;
      messagePlaceholder: string;
    };
    inquiryOptions: {
      commission: string;
      stage: string;
      exhibition: string;
      other: string;
    };
    validation: {
      nameRequired: string;
      emailInvalid: string;
      messageRequired: string;
    };
    sendButton: string;
    confirmation: {
      eyebrow: string;
      title: string;
      body: string;
      sendAnother: string;
    };
  };
  footer: {
    credit: string;
    location: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    meta: {
      siteTitle: 'BETO [Robert-Emanuel Rusu] — Visual Artist & New Media Designer',
      homeDescription:
        'Interdisciplinary visual artist, new media designer, and founder of Amplified Mind Flow (AMF) based in Iași, Romania.',
      projectsDescription:
        'Selected art and research works by BETO spanning interactive video installations, experimental montage, hybrid artist books, and 3D visual art.',
      commissionsDescription:
        'Commercial and institutional commissions by BETO and Amplified Mind Flow (AMF): architectural video mapping, stage video design, live visuals, and AR.',
      servicesDescription:
        'Architectural video mapping, stage and theater video design, interactive installations, and creative technology services.',
      aboutDescription:
        'Biography, grants, awards, and chronological timeline of Robert-Emanuel Rusu (BETO), founder of AMF and co-founder of Inițiativa CADRU.',
      contactDescription:
        'Direct inquiries and collaboration requests for commissions, stage visuals, exhibitions, and festivals.',
    },
    nav: {
      projects: 'PROJECTS',
      commissions: 'COMMISSIONS',
      services: 'SERVICES',
      about: 'ABOUT',
      contact: 'CONTACT',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      primaryNavAria: 'Primary navigation',
      mobileNavAria: 'Mobile navigation',
      languageSwitcherAria: 'Language switcher',
    },
    home: {
      roleBracket: '[Robert-Emanuel Rusu]',
      tagline: 'Interdisciplinary Visual Artist & New Media Designer',
      scrollCue: 'SCROLL TO EXPLORE',
      phaseNote: 'PHASE 02 SKELETON — ORGANIC NEURAL TREE SCHEDULED FOR PHASE 03',
      rootLabel: 'ORIGIN / BETO',
      treeHint: 'HOVER A NODE TO ILLUMINATE PATH — CLICK TO ENTER',
      sectionsNavAria: 'Portfolio sections',
      nodes: {
        projects: {
          label: 'PROJECTS',
          subtitle: 'Art & Research',
        },
        commissions: {
          label: 'COMMISSIONS',
          subtitle: 'Video Mapping, Stage & Client Work',
        },
        services: {
          label: 'SERVICES',
          subtitle: 'Creative Direction & Production',
        },
        about: {
          label: 'ABOUT',
          subtitle: 'Bio, CV & Recognition',
        },
        contact: {
          label: 'CONTACT',
          subtitle: 'Inquiries & Direct Links',
        },
      },
    },
    gallery: {
      projectsEyebrow: 'ARCHIVE / 01',
      projectsTitle: 'PROJECTS',
      projectsSubtitle:
        'Independent and collaborative art & research works exploring perception, algorithmic identity, and spatial media.',
      commissionsEyebrow: 'ARCHIVE / 02',
      commissionsTitle: 'COMMISSIONS',
      commissionsSubtitle:
        'Architectural video mapping, theatrical stage video design, live visuals, and large-scale AR experiences.',
      overview: 'OVERVIEW',
      index: 'INDEX',
      all: 'ALL',
      categories: {
        installations: 'INSTALLATIONS',
        'video-art': 'VIDEO ART',
        'artist-book': 'ARTIST BOOK',
        '3d-visual': '3D VISUAL',
        'video-mapping': 'VIDEO MAPPING',
        'stage-design': 'STAGE DESIGN',
        'live-visuals': 'LIVE VISUALS',
        'ar-experiences': 'AR EXPERIENCES',
      },
      tableHeaders: {
        year: 'YEAR',
        project: 'PROJECT',
        category: 'CATEGORY',
        location: 'LOCATION',
      },
      overviewPhaseNotice: {
        eyebrow: 'PHASE 04 PREVIEW',
        title: '3D Diagonally Stacked Planes Carousel',
        body: 'The interactive Z-space diagonal gallery with geometric test planes and wheel/drag navigation will be built in Phase 4. Use INDEX view to inspect all entries and open detail pages.',
        switchCta: 'SWITCH TO INDEX',
      },
      carouselHint: 'SCROLL OR DRAG TO EXPLORE',
      openEntry: 'OPEN WORK',
      prevLabel: 'Previous work',
      nextLabel: 'Next work',
      viewModeAria: 'View mode',
      categoryFiltersAria: 'Category filters',
      carouselAriaSuffix: '3D Gallery',
      emptyState: 'No entries match the selected category.',
    },
    detail: {
      backToProjects: 'BACK TO PROJECTS',
      backToCommissions: 'BACK TO COMMISSIONS',
      role: 'ROLE',
      year: 'YEAR',
      location: 'LOCATION',
      context: 'CONTEXT',
      concept: 'CONCEPT',
      mediaGalleryLabel: 'MODULAR MEDIA ARCHIVE',
      mediaPlaceholderNote:
        'Geometric test plane active — modular image, local video (.mp4/.webm), and YouTube embeds will be wired in Phase 4.',
      figureLabel: 'FIG.',
      primaryPlateLabel: 'primary artwork plate',
      videoFallbackLabel: 'Video documentation',
      seekTimelineAria: 'Seek video timeline',
      playVideo: 'Play video',
      pauseVideo: 'Pause video',
      muteVideo: 'Mute video',
      unmuteVideo: 'Unmute video',
      fullscreenVideo: 'Fullscreen',
      nextProject: 'NEXT PROJECT',
      nextCommission: 'NEXT COMMISSION',
      notFoundTitle: 'Entry Not Found',
      notFoundBody: 'The requested work could not be located in this archive.',
    },
    services: {
      eyebrow: 'CAPABILITIES / 03',
      title: 'SERVICES',
      introPrefix: 'Available independently or in partnership with the creative studio ',
      introHighlight: 'Amplified Mind Flow (AMF)',
      introSuffix:
        ' for cultural institutions, festivals, performing arts productions, and forward-thinking brands.',
      deliverablesLabel: 'DELIVERABLES',
      processEyebrow: 'METHODOLOGY',
      processTitle: 'PROCESS',
      ctaTitle: 'Have a spatial, stage, or visual concept in mind?',
      ctaBody: 'Share your timeline, venue specifications, or festival brief for a tailored proposal.',
      ctaButton: 'START A PROJECT',
    },
    about: {
      eyebrow: 'PROFILE / 04',
      title: 'ABOUT',
      subtitle: 'Robert-Emanuel Rusu (BETO) — Visual Artist, New Media Designer & Creative Director',
      bioLabel: 'BIOGRAPHY',
      awardsEyebrow: 'RECOGNITION',
      awardsTitle: 'GRANTS & AWARDS',
      timelineEyebrow: 'CHRONOLOGY',
      timelineTitle: 'TIMELINE',
      timelineTabsAria: 'Timeline year filter',
      downloadCv: 'DOWNLOAD FULL CV (PDF)',
      cvNotice: 'Placeholder action — connect your final PDF to /public/media/BETO_CV.pdf.',
    },
    contact: {
      eyebrow: 'INQUIRIES / 05',
      title: 'CONTACT',
      subtitle: 'For architectural video mapping, stage visuals, exhibitions, residencies, and collaborations.',
      directLabel: 'DIRECT CHANNELS',
      emailLabel: 'EMAIL',
      phoneLabel: 'PHONE',
      socialLabel: 'INSTAGRAM',
      locationLabel: 'BASE',
      locationValue: 'Iași, Romania',
      availabilityValue: 'Available internationally',
      copy: 'COPY',
      copied: 'COPIED',
      formLabel: 'PROJECT BRIEF',
      fields: {
        name: 'NAME',
        namePlaceholder: 'Your name or organization',
        email: 'EMAIL',
        emailPlaceholder: 'you@domain.com',
        inquiryType: 'INQUIRY TYPE',
        message: 'MESSAGE',
        messagePlaceholder: 'Tell me about your project, venue, timeline, or exhibition context…',
      },
      inquiryOptions: {
        commission: 'Commission / Video Mapping',
        stage: 'Stage / Visuals',
        exhibition: 'Exhibition / Festival',
        other: 'Other',
      },
      validation: {
        nameRequired: 'Please enter your name.',
        emailInvalid: 'Please enter a valid email address.',
        messageRequired: 'Please include a short message about your inquiry.',
      },
      sendButton: 'SEND MESSAGE',
      confirmation: {
        eyebrow: 'TRANSMISSION RECEIVED',
        title: 'Message Recorded',
        body: 'Thank you for reaching out. This demo confirmation state is active; connect a form endpoint or email service before launch.',
        sendAnother: 'SEND ANOTHER MESSAGE',
      },
    },
    footer: {
      credit: 'BETO [Robert-Emanuel Rusu]',
      location: 'IAȘI, RO',
    },
  },
  ro: {
    meta: {
      siteTitle: 'BETO [Robert-Emanuel Rusu] — Artist Vizual & Designer New Media',
      homeDescription:
        'Artist vizual interdisciplinar, designer new media și fondator Amplified Mind Flow (AMF), activând din Iași, România.',
      projectsDescription:
        'Lucrări selectate de artă și cercetare semnate BETO: instalații video interactive, montaj experimental, carte de artist hibridă și artă vizuală 3D.',
      commissionsDescription:
        'Proiecte comerciale și instituționale semnate BETO și Amplified Mind Flow (AMF): video mapping arhitectural, design video scenic, visuals live și AR.',
      servicesDescription:
        'Servicii de video mapping arhitectural, design video pentru scenă și teatru, instalații interactive și tehnologie creativă.',
      aboutDescription:
        'Biografie, burse, premii și cronologia activității lui Robert-Emanuel Rusu (BETO), fondator AMF și co-fondator Inițiativa CADRU.',
      contactDescription:
        'Contact direct și solicitări de colaborare pentru comisioane, vizualuri scenice, expoziții și festivaluri.',
    },
    nav: {
      projects: 'PROIECTE',
      commissions: 'COMISIOANE',
      services: 'SERVICII',
      about: 'DESPRE',
      contact: 'CONTACT',
      openMenu: 'Deschide meniul de navigare',
      closeMenu: 'Închide meniul de navigare',
      primaryNavAria: 'Navigare principală',
      mobileNavAria: 'Navigare mobilă',
      languageSwitcherAria: 'Schimbare limbă',
    },
    home: {
      roleBracket: '[Robert-Emanuel Rusu]',
      tagline: 'Artist Vizual Interdisciplinar & Designer New Media',
      scrollCue: 'DERULEAZĂ PENTRU EXPLORARE',
      phaseNote: 'SCHELET FAZA 02 — ARBORELE NEURAL ORGANIC VA FI IMPLEMENTAT ÎN FAZA 03',
      rootLabel: 'ORIGINE / BETO',
      treeHint: 'PLASEAZĂ CURSORUL PE UN NOD — CLICK PENTRU ACCES',
      sectionsNavAria: 'Secțiuni portofoliu',
      nodes: {
        projects: {
          label: 'PROIECTE',
          subtitle: 'Artă & Cercetare',
        },
        commissions: {
          label: 'COMISIOANE',
          subtitle: 'Video Mapping, Scenă & Clienți',
        },
        services: {
          label: 'SERVICII',
          subtitle: 'Direcție Creativă & Producție',
        },
        about: {
          label: 'DESPRE',
          subtitle: 'Bio, CV & Recunoaștere',
        },
        contact: {
          label: 'CONTACT',
          subtitle: 'Solicitări & Linkuri Directe',
        },
      },
    },
    gallery: {
      projectsEyebrow: 'ARHIVĂ / 01',
      projectsTitle: 'PROIECTE',
      projectsSubtitle:
        'Lucrări independente și colaborative de artă și cercetare care explorează percepția, identitatea algoritmică și media spațială.',
      commissionsEyebrow: 'ARHIVĂ / 02',
      commissionsTitle: 'COMISIOANE',
      commissionsSubtitle:
        'Video mapping arhitectural, design video pentru scenă și teatru, visuals live și experiențe AR la scară largă.',
      overview: 'PRIVIRE DE ANSAMBLU',
      index: 'INDEX',
      all: 'TOATE',
      categories: {
        installations: 'INSTALAȚII',
        'video-art': 'ARTĂ VIDEO',
        'artist-book': 'CARTE DE ARTIST',
        '3d-visual': 'VIZUAL 3D',
        'video-mapping': 'VIDEO MAPPING',
        'stage-design': 'DESIGN SCENIC',
        'live-visuals': 'VISUALS LIVE',
        'ar-experiences': 'EXPERIENȚE AR',
      },
      tableHeaders: {
        year: 'AN',
        project: 'PROIECT',
        category: 'CATEGORIE',
        location: 'LOCAȚIE',
      },
      overviewPhaseNotice: {
        eyebrow: 'PREVIZUALIZARE FAZA 04',
        title: 'Carusel 3D cu planuri stivuite diagonal',
        body: 'Galeria interactivă în spațiu Z cu planuri geometrice de test și navigare prin scroll/drag va fi construită în Faza 4. Folosește modul INDEX pentru a explora toate lucrările și paginile de detaliu.',
        switchCta: 'COMUTĂ LA INDEX',
      },
      carouselHint: 'DERULEAZĂ SAU TRAGE PENTRU EXPLORARE',
      openEntry: 'DESCHIDE LUCRAREA',
      prevLabel: 'Lucrarea anterioară',
      nextLabel: 'Lucrarea următoare',
      viewModeAria: 'Mod de afișare',
      categoryFiltersAria: 'Filtre categorii',
      carouselAriaSuffix: 'Galerie 3D',
      emptyState: 'Nu există lucrări pentru categoria selectată.',
    },
    detail: {
      backToProjects: 'ÎNAPOI LA PROIECTE',
      backToCommissions: 'ÎNAPOI LA COMISIOANE',
      role: 'ROL',
      year: 'AN',
      location: 'LOCAȚIE',
      context: 'CONTEXT',
      concept: 'CONCEPT',
      mediaGalleryLabel: 'ARHIVĂ MEDIA MODULARĂ',
      mediaPlaceholderNote:
        'Plan geometric de test activ — imaginile modulare, clipurile locale (.mp4/.webm) și embed-urile YouTube vor fi conectate în Faza 4.',
      figureLabel: 'FIG.',
      primaryPlateLabel: 'planșă principală',
      videoFallbackLabel: 'Documentare video',
      seekTimelineAria: 'Navighează în cronologia video',
      playVideo: 'Redă video',
      pauseVideo: 'Pauză video',
      muteVideo: 'Fără sunet',
      unmuteVideo: 'Activează sunetul',
      fullscreenVideo: 'Ecran complet',
      nextProject: 'PROIECTUL URMĂTOR',
      nextCommission: 'COMISIONUL URMĂTOR',
      notFoundTitle: 'Lucrare inexistentă',
      notFoundBody: 'Intrarea solicitată nu a putut fi găsită în această arhivă.',
    },
    services: {
      eyebrow: 'CAPABILITĂȚI / 03',
      title: 'SERVICII',
      introPrefix: 'Disponibil independent sau în parteneriat cu studioul creativ ',
      introHighlight: 'Amplified Mind Flow (AMF)',
      introSuffix:
        ' pentru instituții culturale, festivaluri, producții performative și branduri orientate spre inovație.',
      deliverablesLabel: 'LIVRABILE',
      processEyebrow: 'METODOLOGIE',
      processTitle: 'PROCES',
      ctaTitle: 'Ai un concept spațial, scenic sau vizual?',
      ctaBody: 'Trimite calendarul, detaliile locației sau brief-ul festivalului pentru o propunere dedicată.',
      ctaButton: 'ÎNCEPE UN PROIECT',
    },
    about: {
      eyebrow: 'PROFIL / 04',
      title: 'DESPRE',
      subtitle: 'Robert-Emanuel Rusu (BETO) — Artist Vizual, Designer New Media & Director Creativ',
      bioLabel: 'BIOGRAFIE',
      awardsEyebrow: 'RECUNOAȘTERE',
      awardsTitle: 'BURSE & PREMII',
      timelineEyebrow: 'CRONOLOGIE',
      timelineTitle: 'TRAIECTORIE',
      timelineTabsAria: 'Filtru an cronologie',
      downloadCv: 'DESCARCĂ CV COMPLET (PDF)',
      cvNotice: 'Acțiune provizorie — adaugă PDF-ul final la /public/media/BETO_CV.pdf.',
    },
    contact: {
      eyebrow: 'SOLICITĂRI / 05',
      title: 'CONTACT',
      subtitle: 'Pentru video mapping arhitectural, visuals scenice, expoziții, rezidențe și colaborări.',
      directLabel: 'CANALE DIRECTE',
      emailLabel: 'EMAIL',
      phoneLabel: 'TELEFON',
      socialLabel: 'INSTAGRAM',
      locationLabel: 'BAZĂ',
      locationValue: 'Iași, România',
      availabilityValue: 'Disponibil internațional',
      copy: 'COPIAZĂ',
      copied: 'COPIAT',
      formLabel: 'BRIEF DE PROIECT',
      fields: {
        name: 'NUME',
        namePlaceholder: 'Numele tău sau organizația',
        email: 'EMAIL',
        emailPlaceholder: 'tu@domeniu.ro',
        inquiryType: 'TIP SOLICITARE',
        message: 'MESAJ',
        messagePlaceholder: 'Descrie pe scurt proiectul, locația, calendarul sau contextul expozițional…',
      },
      inquiryOptions: {
        commission: 'Comision / Video Mapping',
        stage: 'Scenă / Visuals',
        exhibition: 'Expoziție / Festival',
        other: 'Altele',
      },
      validation: {
        nameRequired: 'Te rog introdu numele tău.',
        emailInvalid: 'Te rog introdu o adresă de email validă.',
        messageRequired: 'Te rog adaugă un scurt mesaj despre solicitare.',
      },
      sendButton: 'TRIMITE MESAJUL',
      confirmation: {
        eyebrow: 'TRANSMISIE ÎNREGISTRATĂ',
        title: 'Mesaj Trimis',
        body: 'Îți mulțumesc pentru mesaj. Aceasta este o stare de confirmare demonstrativă; conectează un endpoint de formular înainte de lansare.',
        sendAnother: 'TRIMITE UN ALT MESAJ',
      },
    },
    footer: {
      credit: 'BETO [Robert-Emanuel Rusu]',
      location: 'IAȘI, RO',
    },
  },
};
