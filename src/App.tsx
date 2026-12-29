import { useEffect, useState } from 'react';
import type { Role } from './lib/validate-access';
import { Catalog } from './sections/Catalog';
import { EarlyAccess } from './sections/EarlyAccess';
import { Faq } from './sections/Faq';
import { Features } from './sections/Features';
import { Footer } from './sections/Footer';
import { GlobeCta } from './sections/GlobeCta';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { HowItWorks } from './sections/HowItWorks';
import { MiniPlayer } from './sections/MiniPlayer';
import { PayOnce } from './sections/PayOnce';
import { Quotes } from './sections/Quotes';
import { Search } from './sections/Search';
import { Sides } from './sections/Sides';
import { useSmoothScroll } from './hooks/use-smooth-scroll';
import { watchPageReady } from './state/page-ready';

export function App() {
  // Search and the audience panels fill in part of the form further down.
  const [role, setRole] = useState<Role | null>(null);
  const [trackTitle, setTrackTitle] = useState<string | null>(null);

  const chooseRole = (next: Role) => {
    setRole(next);
    setTrackTitle(null);
  };
  const requestTrack = (title: string) => {
    setRole('buyer');
    setTrackTitle(title);
  };

  useEffect(watchPageReady, []);
  useSmoothScroll();

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <HowItWorks />
        <Search onRequest={requestTrack} />
        <Features />
        <Catalog />
        <Sides onChoose={chooseRole} />
        <PayOnce />
        <Quotes />
        <EarlyAccess role={role} trackTitle={trackTitle} onRole={setRole} />
        <Faq />
        <GlobeCta />
      </main>
      <Footer />
      <MiniPlayer />
    </>
  );
}
