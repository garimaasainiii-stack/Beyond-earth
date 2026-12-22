import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SPECIMENS } from './data/spaceData';
import { AppRoute, EnquiryTrack } from './types/space';
import { CatalogueView } from './views/CatalogueView';
import { EnquiryView } from './views/EnquiryView';
import { MediaView } from './views/MediaView';
import { ResearchView } from './views/ResearchView';
import { SpecimenDetailView } from './views/SpecimenDetailView';

const BASE_URL = 'https://beyond-earth-black.vercel.app';

function parseLocation(pathname: string): { route: AppRoute; specimenId: string } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/research') return { route: 'research', specimenId: 'mars-jezero' };
  if (clean === '/media') return { route: 'media', specimenId: 'mars-jezero' };
  if (clean === '/enquiry') return { route: 'enquiry', specimenId: 'mars-jezero' };
  if (clean.startsWith('/specimen/')) {
    const id = clean.slice('/specimen/'.length);
    const exists = SPECIMENS.some((s) => s.id === id);
    if (exists) return { route: 'specimen', specimenId: id };
  }
  return { route: 'catalogue', specimenId: 'mars-jezero' };
}

function getPathForState(route: AppRoute, specimenId: string): string {
  if (route === 'research') return '/research';
  if (route === 'media') return '/media';
  if (route === 'enquiry') return '/enquiry';
  if (route === 'specimen') return `/specimen/${specimenId}`;
  return '/';
}

function getTitleForState(route: AppRoute, specimenId: string): string {
  if (route === 'research') return 'Research Monographs — BEYOND EARTH';
  if (route === 'media') return 'Watch & Listen — BEYOND EARTH';
  if (route === 'enquiry') return 'Partner & Enquiry Hub — BEYOND EARTH';
  if (route === 'specimen') {
    const found = SPECIMENS.find((s) => s.id === specimenId);
    return found ? `${found.title} — BEYOND EARTH` : 'Specimen Dossier — BEYOND EARTH';
  }
  return 'BEYOND EARTH — Space Archive & Discovery Hub';
}

export default function App() {
  const initial = parseLocation(window.location.pathname);
  const [route, setRoute] = useState<AppRoute>(initial.route);
  const [activeSpecimenId, setActiveSpecimenId] = useState<string>(initial.specimenId);
  const [activeMonographIndex, setActiveMonographIndex] = useState<number>(0);
  const [enquiryTrack, setEnquiryTrack] = useState<EnquiryTrack>('Educational Partnerships');
  const [enquiryBrief, setEnquiryBrief] = useState<string>('');

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseLocation(window.location.pathname);
      setRoute(parsed.route);
      setActiveSpecimenId(parsed.specimenId);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const path = getPathForState(route, activeSpecimenId);
    const fullUrl = `${BASE_URL}${path}`;
    document.title = getTitleForState(route, activeSpecimenId);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', fullUrl);
    }
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', fullUrl);
    }
  }, [route, activeSpecimenId]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pushPath = (nextRoute: AppRoute, specimenId = activeSpecimenId) => {
    const targetPath = getPathForState(nextRoute, specimenId);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
  };

  const handleNavigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    pushPath(nextRoute);
    scrollToTop();
  };

  const handleSelectSpecimen = (specimenId: string) => {
    setActiveSpecimenId(specimenId);
    setRoute('specimen');
    pushPath('specimen', specimenId);
    scrollToTop();
  };

  const handleSelectMonograph = (index: number) => {
    setActiveMonographIndex(index);
    setRoute('research');
    pushPath('research');
    scrollToTop();
  };

  const handleOpenEnquiry = (track: EnquiryTrack, contextBrief = '') => {
    setEnquiryTrack(track);
    setEnquiryBrief(contextBrief);
    setRoute('enquiry');
    pushPath('enquiry');
    scrollToTop();
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header activeRoute={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route === 'catalogue' && (
          <CatalogueView
            onSelectSpecimen={handleSelectSpecimen}
            onSelectMonograph={handleSelectMonograph}
            onNavigate={handleNavigate}
          />
        )}

        {route === 'specimen' && (
          <SpecimenDetailView
            specimenId={activeSpecimenId}
            onBackToCatalogue={() => handleNavigate('catalogue')}
            onSelectSpecimen={handleSelectSpecimen}
            onOpenMonograph={handleSelectMonograph}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {route === 'research' && (
          <ResearchView
            selectedIndex={activeMonographIndex}
            onSelectIndex={setActiveMonographIndex}
            onInspectSpecimen={handleSelectSpecimen}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {route === 'media' && <MediaView onOpenEnquiry={handleOpenEnquiry} />}

        {route === 'enquiry' && (
          <EnquiryView initialTrack={enquiryTrack} initialBrief={enquiryBrief} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
