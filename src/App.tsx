import { useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AppRoute, EnquiryTrack } from './types/space';
import { CatalogueView } from './views/CatalogueView';
import { EnquiryView } from './views/EnquiryView';
import { MediaView } from './views/MediaView';
import { ResearchView } from './views/ResearchView';
import { SpecimenDetailView } from './views/SpecimenDetailView';

export default function App() {
  const [route, setRoute] = useState<AppRoute>('catalogue');
  const [activeSpecimenId, setActiveSpecimenId] = useState<string>('mars-jezero');
  const [activeMonographIndex, setActiveMonographIndex] = useState<number>(0);
  const [enquiryTrack, setEnquiryTrack] = useState<EnquiryTrack>('Educational Partnerships');
  const [enquiryBrief, setEnquiryBrief] = useState<string>('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    scrollToTop();
  };

  const handleSelectSpecimen = (specimenId: string) => {
    setActiveSpecimenId(specimenId);
    setRoute('specimen');
    scrollToTop();
  };

  const handleSelectMonograph = (index: number) => {
    setActiveMonographIndex(index);
    setRoute('research');
    scrollToTop();
  };

  const handleOpenEnquiry = (track: EnquiryTrack, contextBrief = '') => {
    setEnquiryTrack(track);
    setEnquiryBrief(contextBrief);
    setRoute('enquiry');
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
