import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const SITE_URL = 'https://beyond-earth-black.vercel.app';

interface SeoRoute {
  routePath: string;
  outFile: string;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  lead: string;
  sections: { heading: string; body: string }[];
  relatedLinks: { href: string; label: string; summary: string }[];
}

const SEO_ROUTES: SeoRoute[] = [
  {
    routePath: '/research',
    outFile: 'research.html',
    title: 'Research Monographs — BEYOND EARTH',
    description:
      'Read peer-reviewed space dispatches on black hole event horizons, TRAPPIST-1e exoplanet biosignatures, and future Mars exploration habitats.',
    kicker: 'Original Editorial Monographs · Peer-Reviewed',
    h1: 'Research & Space Dispatches',
    lead: 'Explore three flagship long-form research monographs covering supermassive black hole physics, astrobiology and ocean worlds, and sustained human exploration of Mars—paired with citation kits, DOIs, and academic licensing.',
    sections: [
      {
        heading: 'Monograph 01: Mysteries of Black Holes',
        body: 'Authored by Dr. Elena Vance, this astrophysics monograph examines Sagittarius A* and M87* using Event Horizon Telescope VLBI polarimetry, event horizon magnetic fields, Hawking radiation, and the quantum information paradox probed by gravitational-wave interferometry.',
      },
      {
        heading: 'Monograph 02: Possibility of Extraterrestrial Life',
        body: 'Authored by Dr. Marcus Chen, this astrobiology dispatch investigates JWST NIRSpec transmission spectroscopy on TRAPPIST-1e alongside subsurface saltwater oceans and hydrothermal vent chemistry on Europa and Enceladus.',
      },
      {
        heading: 'Monograph 03: Future of Mars Exploration',
        body: 'Authored by Dr. Sara Al-Mansoor, this planetary science monograph details sample caching in Jezero Crater, MOXIE carbon-dioxide oxygen electrolysis, nuclear surface power, and closed-loop habitat architectures for crewed expeditions.',
      },
    ],
    relatedLinks: [
      { href: '/specimen/sagittarius-a', label: 'Sagittarius A* Event Horizon', summary: 'VLBI interferometry and mass telemetry at 26,670 light-years.' },
      { href: '/specimen/trappist-1e', label: 'TRAPPIST-1e & Ocean Worlds', summary: 'Temperate rocky exoplanet spectroscopy dossier.' },
      { href: '/specimen/mars-jezero', label: 'Mars & Jezero Crater', summary: 'Perseverance rover and ancient delta telemetry.' },
      { href: '/enquiry', label: 'Request Academic Licensing', summary: 'Connect with our research and curriculum partnership desk.' },
    ],
  },
  {
    routePath: '/media',
    outFile: 'media.html',
    title: 'Watch, Listen & Explore — BEYOND EARTH',
    description:
      'Stream astronomical documentaries, listen to mission scientist podcast interviews, and test your knowledge with interactive space quizzes.',
    kicker: 'Documentaries · Podcasts · Quizzes',
    h1: 'Watch, Listen & Explore',
    lead: 'Discover curated 4K space documentaries, archival launch films, scientist audio briefings on gravitational waves and exoplanet atmospheres, and interactive cosmic knowledge checks built for classrooms and enthusiasts.',
    sections: [
      {
        heading: 'Original Documentaries & Briefings',
        body: 'Featured titles include Galaxies Beyond the Milky Way (42-minute 4K documentary on Local Group kinematics and Andromeda M31), Inside the Orbital Suit (28-minute commander interview on EVA operations), and Ignition: The Saturn V Story (18-minute archival restoration of Apollo 11).',
      },
      {
        heading: 'BEYOND EARTH Audio Feed',
        body: 'Listen to Episode 42 (Listening to Gravitational Ripples with Dr. Elena Vance and Prof. Tariq Nair) and Episode 41 (Decoding Alien Atmospheres with Dr. Marcus Chen), complete with episode excerpts and syndication enquiries.',
      },
      {
        heading: 'Interactive Cosmic Quiz Lab',
        body: 'Test your knowledge across Voyager 1 interstellar telemetry, Jezero Crater paleolake selection criteria, and galactic center distance measurements, with educator quiz packs available through our partnership desk.',
      },
    ],
    relatedLinks: [
      { href: '/specimen/andromeda-m31', label: 'Andromeda Galaxy (M31)', summary: 'Deep-field survey accompanying Galaxies Beyond the Milky Way.' },
      { href: '/specimen/orbital-eva-suit', label: 'Orbital EVA Command Suit', summary: 'Engineering dossier for Inside the Orbital Suit.' },
      { href: '/specimen/apollo-saturn-v', label: 'Saturn V Launch Architecture', summary: 'Flight parameters featured in Ignition: The Saturn V Story.' },
      { href: '/enquiry', label: 'License for Screening', summary: 'Request institutional screening links and speaker sessions.' },
    ],
  },
  {
    routePath: '/enquiry',
    outFile: 'enquiry.html',
    title: 'Partner & Enquiry Hub — BEYOND EARTH',
    description:
      'Connect with BEYOND EARTH for educational partnerships, research dataset access, documentary licensing, sponsorships, and speaking events.',
    kicker: 'Direct Conversion Desk',
    h1: 'Partner & Enquiry Hub',
    lead: 'Instead of paywalls or checkout gates, every discovery journey on BEYOND EARTH leads to our curatorial desk—connecting educators, universities, broadcasters, researchers, and sponsors directly with our team.',
    sections: [
      {
        heading: 'Active Partnership Tracks',
        body: 'Submit briefs across six dedicated desks: Educational Partnerships & Curriculum Kits, Research Collaborations & Telemetry Datasets, Media & Content Partnerships, Advertising & Sponsorships, Events & Webinars, and General Enquiries.',
      },
      {
        heading: 'Response Service Level',
        body: 'All academic, institutional, museum, and media partnership enquiries receive a direct curatorial response within 2 business days with dataset references, licensing scopes, or speaker availability.',
      },
    ],
    relatedLinks: [
      { href: '/', label: 'Browse Space Catalogue', summary: 'Explore all six planetary, astrophysical, and mission dossiers.' },
      { href: '/research', label: 'Read Research Monographs', summary: 'Peer-reviewed dispatches on black holes, astrobiology, and Mars.' },
      { href: '/media', label: 'Explore Watch & Listen', summary: 'Documentaries, scientist podcasts, and interactive space quizzes.' },
    ],
  },
  {
    routePath: '/specimen/mars-jezero',
    outFile: 'specimen/mars-jezero.html',
    title: 'Mars & Jezero Crater — BEYOND EARTH',
    description:
      'Verified telemetry dossier for Mars and Jezero Crater: 1.52 AU heliocentric distance, Perseverance rover sample caching, and MOXIE oxygen experiments.',
    kicker: 'Specimen SOL-1340 · Planetary Science',
    h1: 'Mars & Jezero Crater',
    lead: 'An ancient 45-kilometer lacustrine impact basin where rivers once carved clay-rich deltas—now the primary astrobiology and sample-return site for the NASA Perseverance rover.',
    sections: [
      {
        heading: 'Planetary & Atmospheric Parameters',
        body: 'Heliocentric distance: 1.52 AU. Surface gravity: 3.72 m/s². Orbital period: 687 Earth days. Mean surface temperature: -63 °C. Core delta sediments record liquid water activity on Mars 3.5 billion years ago.',
      },
      {
        heading: 'Active Exploration Milestones',
        body: 'Perseverance Rover (active, Sol 1,340) is caching 24+ sealed rock core samples from Neretva Vallis for future Mars Sample Return. The MOXIE experiment produced 122 grams of oxygen directly from Martian CO2.',
      },
    ],
    relatedLinks: [
      { href: '/research', label: 'Read Mars Monograph', summary: 'Sample return architecture and future Martian habitats.' },
      { href: '/specimen/trappist-1e', label: 'TRAPPIST-1e & Ocean Worlds', summary: 'Compare Mars with habitable-zone exoplanets.' },
      { href: '/enquiry', label: 'Enquire on Mars Datasets', summary: 'Request educator briefs and Jezero Crater imagery.' },
    ],
  },
  {
    routePath: '/specimen/sagittarius-a',
    outFile: 'specimen/sagittarius-a.html',
    title: 'Sagittarius A* Event Horizon — BEYOND EARTH',
    description:
      'Astrophysics dossier for Sagittarius A*: 4.15 million solar masses at 26,670 light-years, imaged by the Event Horizon Telescope VLBI array.',
    kicker: 'Specimen SGR-A* · Astrophysics',
    h1: 'Sagittarius A* Event Horizon',
    lead: 'Our galaxy’s central supermassive black hole, resolved via Earth-sized VLBI interferometry to reveal coherent magnetic plasma fields orbiting at relativistic velocities.',
    sections: [
      {
        heading: 'Verified Astrophysics Parameters',
        body: 'Solar mass equivalent: 4.15M solar masses. Distance from Earth: 26,670 light-years. Angular shadow diameter: 51.8 microarcseconds. Mean accretion flux density: 3.4 Jy at 230 GHz.',
      },
      {
        heading: 'Observatory Mission Logs',
        body: 'The Event Horizon Telescope synchronized eight global radio observatories at 1.3 mm wavelength to resolve the glowing accretion ring. Tracking star S2 at 7,650 km/s confirmed relativistic precession predictions.',
      },
    ],
    relatedLinks: [
      { href: '/research', label: 'Read Black Holes Monograph', summary: 'Event horizons, Hawking radiation, and quantum information.' },
      { href: '/specimen/andromeda-m31', label: 'Andromeda Galaxy (M31)', summary: 'Compare Milky Way core kinematics with M31.' },
      { href: '/enquiry', label: 'Request VLBI Datasets', summary: 'Enquire about polarimetric plates and lecture briefs.' },
    ],
  },
  {
    routePath: '/specimen/trappist-1e',
    outFile: 'specimen/trappist-1e.html',
    title: 'TRAPPIST-1e & Ocean Worlds — BEYOND EARTH',
    description:
      'Exoplanet dossier for TRAPPIST-1e at 40.7 light-years: JWST NIRSpec transmission spectroscopy and comparative ocean-world telemetry from Europa.',
    kicker: 'Specimen T1E-40.7 · Planetary Science',
    h1: 'TRAPPIST-1e & Ocean Worlds',
    lead: 'An Earth-sized rocky world orbiting within the conservative habitable zone of an ultra-cool M-dwarf star, paired with comparative ocean-world telemetry from Europa.',
    sections: [
      {
        heading: 'Planetary & Orbital Parameters',
        body: 'Distance from Earth: 40.7 light-years. Planetary radius: 0.92 Earth radii. Orbital period: 6.10 Earth days. Equilibrium temperature: 251 K inside the conservative habitable zone.',
      },
      {
        heading: 'Spectroscopy & Comparative Surveys',
        body: 'JWST NIRSpec transit surveys probe atmospheric transmission bands for carbon dioxide, methane, and water vapor disequilibrium, benchmarked against subsurface saltwater ocean studies by Europa Clipper at 5.20 AU.',
      },
    ],
    relatedLinks: [
      { href: '/research', label: 'Read Astrobiology Monograph', summary: 'Atmospheric biosignatures and ocean-world habitability.' },
      { href: '/media', label: 'Listen to Decoding Alien Atmospheres', summary: 'Podcast interview on exoplanet infrared spectroscopy.' },
      { href: '/enquiry', label: 'Request Spectroscopy Kits', summary: 'Classroom guides and transit spectrum figures.' },
    ],
  },
  {
    routePath: '/specimen/andromeda-m31',
    outFile: 'specimen/andromeda-m31.html',
    title: 'Andromeda Galaxy (M31) — BEYOND EARTH',
    description:
      'Deep-space dossier for Andromeda Galaxy (M31): 2.54 million light-years away, 152,000 light-year span, and dark matter halo kinematics.',
    kicker: 'Specimen NGC-224 · Astrophysics',
    h1: 'Andromeda Galaxy (M31)',
    lead: 'The largest spiral galaxy in the Local Group, spanning 152,000 light-years across and hosting over one trillion stars on a 4.5-billion-year convergence trajectory with the Milky Way.',
    sections: [
      {
        heading: 'Galactic Parameters',
        body: 'Distance: 2.54 million light-years. Span diameter: 152,000 light-years. Estimated stellar population: 1 trillion stars. Radial velocity: -301 km/s relative to the Sun.',
      },
      {
        heading: 'Survey & Halo Mapping Logs',
        body: 'The PHAT panchromatic survey resolved 117 million individual stars across M31’s northern disk from ultraviolet to near-infrared. Flat outer rotation curves trace an extended dark matter halo spanning over 300 kiloparsecs.',
      },
    ],
    relatedLinks: [
      { href: '/media', label: 'Watch Galaxies Beyond the Milky Way', summary: '42-minute 4K documentary on Local Group mergers.' },
      { href: '/specimen/sagittarius-a', label: 'Sagittarius A* Event Horizon', summary: 'Explore our own galaxy’s central black hole.' },
      { href: '/enquiry', label: 'License Deep-Field Plates', summary: 'Request 4K mosaic licensing for screenings and exhibits.' },
    ],
  },
  {
    routePath: '/specimen/apollo-saturn-v',
    outFile: 'specimen/apollo-saturn-v.html',
    title: 'Saturn V Launch Architecture — BEYOND EARTH',
    description:
      'Mission hardware dossier for the Apollo 11 Saturn V launch vehicle: 35.1 MN thrust, 110.6 m height, and 48,600 kg trans-lunar payload.',
    kicker: 'Specimen SA-506 · Missions & Hardware',
    h1: 'Saturn V Launch Architecture',
    lead: 'Three-stage liquid-propellant super heavy-lift launch vehicle producing 35.1 meganewtons of sea-level thrust via five F-1 engines—delivering 48.6 metric tons to trans-lunar injection.',
    sections: [
      {
        heading: 'Propulsion & Vehicle Specifications',
        body: 'Liftoff thrust: 35.1 MN. Vehicle height: 110.6 meters. Trans-lunar injection payload: 48,600 kg. S-IC first stage burn duration: 168 seconds across five Rocketdyne F-1 engines.',
      },
      {
        heading: 'Archival Flight Logs',
        body: 'At Launch Complex 39A, five F-1 engines consumed 20 metric tons of RP-1 and liquid oxygen per second. The S-IVB third stage reignited its single J-2 engine in parking orbit to reach 10.8 km/s for lunar intercept.',
      },
    ],
    relatedLinks: [
      { href: '/media', label: 'Watch Ignition: The Saturn V Story', summary: 'Restored launch pad telemetry and Apollo 11 audio.' },
      { href: '/specimen/orbital-eva-suit', label: 'Orbital EVA Command Suit', summary: 'Explore extravehicular mobility unit engineering.' },
      { href: '/enquiry', label: 'Request Archival Telemetry', summary: 'Curriculum packets and restored launch datasets.' },
    ],
  },
  {
    routePath: '/specimen/orbital-eva-suit',
    outFile: 'specimen/orbital-eva-suit.html',
    title: 'Orbital EVA Command Suit — BEYOND EARTH',
    description:
      'Hardware dossier for the Extravehicular Mobility Unit command suit: 29.6 kPa pressure, ±140 °C thermal protection, and 8.5-hour oxygen reserve.',
    kicker: 'Specimen EMU-X4 · Missions & Hardware',
    h1: 'Orbital EVA Command Suit',
    lead: 'Self-contained anthropomorphic spacecraft engineered to sustain astronauts during seven-hour extravehicular repairs across extreme orbital temperatures.',
    sections: [
      {
        heading: 'Life Support & Operating Parameters',
        body: 'Operating suit pressure: 29.6 kPa. Thermal protection range: ±140 °C. Oxygen reserve: 8.5 hours. Orbital operating velocity: 7.66 km/s in Low Earth Orbit.',
      },
      {
        heading: 'Subsystem Readiness Logs',
        body: 'The dual-loop Primary Life Support Subsystem pairs sublimator cooling with CO2 scrubbers to regulate metabolic heat. The gold-coated solar visor assembly attenuates unshielded solar glare while preserving visual clarity.',
      },
    ],
    relatedLinks: [
      { href: '/media', label: 'Watch Inside the Orbital Suit', summary: 'Commander briefings on extravehicular repairs.' },
      { href: '/specimen/apollo-saturn-v', label: 'Saturn V Launch Architecture', summary: 'Apollo 11 heavy-lift vehicle engineering dossier.' },
      { href: '/enquiry', label: 'Book Speaker Session', summary: 'Microgravity life-support talks and educator workshops.' },
    ],
  },
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const ALL_ARCHIVE_LINKS: { href: string; label: string }[] = [
  { href: '/', label: 'Catalogue' },
  { href: '/research', label: 'Research Monographs' },
  { href: '/media', label: 'Watch & Listen' },
  { href: '/enquiry', label: 'Partner & Enquire' },
  { href: '/specimen/mars-jezero', label: 'Mars & Jezero Crater' },
  { href: '/specimen/sagittarius-a', label: 'Sagittarius A*' },
  { href: '/specimen/trappist-1e', label: 'TRAPPIST-1e' },
  { href: '/specimen/andromeda-m31', label: 'Andromeda M31' },
  { href: '/specimen/apollo-saturn-v', label: 'Saturn V' },
  { href: '/specimen/orbital-eva-suit', label: 'Orbital EVA Suit' },
];

function buildFallbackMarkup(route: SeoRoute): string {
  const isResearch = route.routePath === '/research';
  const dateLine = isResearch
    ? `<p style="color:#94a3b8;font-size:13px;margin-top:8px;">Published <time datetime="2026-12-01">December 1, 2026</time> · Updated <time datetime="2026-12-22">December 22, 2026</time></p>`
    : `<p style="color:#94a3b8;font-size:13px;margin-top:8px;">Last updated <time datetime="2026-12-22">December 22, 2026</time></p>`;

  const sectionsHtml = route.sections
    .map(
      (section) => `
        <section style="margin-top:32px;">
          <h2 style="font-size:22px;margin-bottom:8px;">${escapeHtml(section.heading)}</h2>
          <p style="color:#94a3b8;max-width:760px;line-height:1.65;">${escapeHtml(section.body)}</p>
        </section>`,
    )
    .join('\n');

  const relatedHtml = route.relatedLinks
    .map(
      (link) =>
        `<li><a href="${escapeHtml(link.href)}" style="color:#22d3ee;">${escapeHtml(link.label)}</a> — ${escapeHtml(link.summary)}</li>`,
    )
    .join('\n            ');

  const archiveNavHtml = ALL_ARCHIVE_LINKS.map(
    (link) => `<a href="${escapeHtml(link.href)}" style="color:#94a3b8;text-decoration:none;margin-right:16px;">${escapeHtml(link.label)}</a>`,
  ).join('\n          ');

  return `<header style="padding:16px 24px;border-bottom:1px solid #1e293b;background:#05070e;">
        <nav aria-label="Primary navigation" style="max-width:1280px;margin:0 auto;display:flex;gap:24px;align-items:center;flex-wrap:wrap;">
          <a href="/" style="color:#f1f5f9;font-weight:700;text-decoration:none;">BEYOND EARTH</a>
          <a href="/" style="color:#94a3b8;text-decoration:none;">Catalogue</a>
          <a href="/research" style="color:#94a3b8;text-decoration:none;">Research</a>
          <a href="/media" style="color:#94a3b8;text-decoration:none;">Watch &amp; Listen</a>
          <a href="/enquiry" style="color:#94a3b8;text-decoration:none;">Partner &amp; Enquire</a>
        </nav>
      </header>
      <main style="max-width:1280px;margin:0 auto;padding:48px 24px;color:#f1f5f9;">
        <p style="color:#22d3ee;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;">${escapeHtml(route.kicker)}</p>
        <h1 style="font-size:44px;line-height:1.1;margin:12px 0;">${escapeHtml(route.h1)}</h1>
        ${dateLine}
        <p style="color:#cbd5e1;max-width:740px;line-height:1.65;">${escapeHtml(route.lead)}</p>${sectionsHtml}
        <section style="margin-top:32px;">
          <h2 style="font-size:22px;margin-bottom:8px;">Observatory Methodology &amp; Academic Access</h2>
          <p style="color:#94a3b8;max-width:760px;line-height:1.65;">
            Every dossier inside the BEYOND EARTH archive compiles peer-reviewed planetary measurements, telescope survey metadata, and mission milestone logs formatted for university classrooms, planetariums, and science communicators. Researchers and educators may request source citations, high-resolution imagery plates, and curriculum packets directly through our curatorial desk with no paywall or account requirement.
          </p>
        </section>
        <section style="margin-top:36px;">
          <h2 style="font-size:22px;margin-bottom:10px;">Continue Exploring</h2>
          <ul style="line-height:1.9;color:#cbd5e1;">
            ${relatedHtml}
          </ul>
        </section>
      </main>
      <footer style="padding:24px;border-top:1px solid #1e293b;color:#94a3b8;font-size:13px;max-width:1280px;margin:0 auto;width:100%;">
        <p style="margin-bottom:12px;">BEYOND EARTH — Explore the Universe, Discover the Unknown.</p>
        <nav aria-label="Archive index" style="display:flex;flex-wrap:wrap;gap:8px 0;">
          ${archiveNavHtml}
        </nav>
      </footer>`;
}

function buildRouteJsonLd(route: SeoRoute, canonicalUrl: string): string {
  if (route.routePath === '/research') {
    return JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'ScholarlyArticle',
        headline: route.h1,
        description: route.description,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        image: `${SITE_URL}/og-image.jpg`,
        datePublished: '2026-12-01T00:00:00Z',
        dateModified: '2026-12-22T00:00:00Z',
        author: [
          { '@type': 'Person', name: 'Dr. Elena Vance' },
          { '@type': 'Person', name: 'Dr. Marcus Chen' },
          { '@type': 'Person', name: 'Dr. Sara Al-Mansoor' },
        ],
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en',
      },
      null,
      2,
    );
  }

  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: route.title,
      headline: route.h1,
      description: route.description,
      url: canonicalUrl,
      image: `${SITE_URL}/og-image.jpg`,
      dateModified: '2026-12-22T00:00:00Z',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    },
    null,
    2,
  );
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Emits static route-specific HTML files with self-referencing canonical URLs,
      // unique metadata, and semantic fallback copy so non-JS crawlers index every
      // sitemap route cleanly with HTTP 200.
      {
        name: 'prerender-seo-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const baseIndexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(baseIndexPath)) {
            return;
          }
          const baseHtml = fs.readFileSync(baseIndexPath, 'utf8');
          const rootOpenTag = '<div id="root" class="min-h-screen flex flex-col">';

          for (const route of SEO_ROUTES) {
            const canonicalUrl = `${SITE_URL}${route.routePath}`;
            const escapedTitle = escapeHtml(route.title);
            const escapedDesc = escapeHtml(route.description);

            let html = baseHtml;
            html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`);
            html = html.replace(
              /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
              `<meta name="description" content="${escapedDesc}" />`,
            );
            html = html.replace(
              /<link rel="canonical" href="[^"]*" \/>/,
              `<link rel="canonical" href="${canonicalUrl}" />`,
            );
            html = html.replace(
              /<meta property="og:url" content="[^"]*" \/>/,
              `<meta property="og:url" content="${canonicalUrl}" />`,
            );
            html = html.replace(
              /<meta property="og:title" content="[^"]*" \/>/,
              `<meta property="og:title" content="${escapedTitle}" />`,
            );
            html = html.replace(
              /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
              `<meta property="og:description" content="${escapedDesc}" />`,
            );
            html = html.replace(
              /<meta name="twitter:title" content="[^"]*" \/>/,
              `<meta name="twitter:title" content="${escapedTitle}" />`,
            );
            html = html.replace(
              /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
              `<meta name="twitter:description" content="${escapedDesc}" />`,
            );

            const extraMetaTags =
              route.routePath === '/research'
                ? `    <meta property="article:published_time" content="2026-12-01T00:00:00Z" />\n    <meta property="article:modified_time" content="2026-12-22T00:00:00Z" />\n`
                : '';
            const routeSchemaScript = `${extraMetaTags}    <script type="application/ld+json">\n${buildRouteJsonLd(route, canonicalUrl)}\n    </script>\n  </head>`;
            html = html.replace('</head>', routeSchemaScript);

            // IMPORTANT: compute root div indices on the mutated `html`, never `baseHtml`,
            // so earlier <head> replacements cannot shift indices and slice mid-tag.
            const rootStart = html.indexOf(rootOpenTag);
            const bodyCloseIndex = html.lastIndexOf('</body>');
            const rootEnd = html.lastIndexOf('</div>', bodyCloseIndex);

            if (rootStart !== -1 && rootEnd !== -1 && rootEnd > rootStart + rootOpenTag.length) {
              html =
                html.slice(0, rootStart + rootOpenTag.length) +
                `\n      ${buildFallbackMarkup(route)}\n    ` +
                html.slice(rootEnd);
            }

            const targetPath = path.join(distDir, route.outFile);
            fs.mkdirSync(path.dirname(targetPath), {recursive: true});
            fs.writeFileSync(targetPath, html, 'utf8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
