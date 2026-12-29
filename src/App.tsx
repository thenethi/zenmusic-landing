import { useEffect } from 'react';
import { Catalog } from './sections/Catalog';
import { Faq } from './sections/Faq';
import { Features } from './sections/Features';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { HowItWorks } from './sections/HowItWorks';
import { PayOnce } from './sections/PayOnce';
import { Quotes } from './sections/Quotes';
import { Search } from './sections/Search';
import { Sides } from './sections/Sides';
import { Stems } from './sections/Stems';
import { watchPageReady } from './state/page-ready';

export function App() {
  useEffect(watchPageReady, []);

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <HowItWorks />
        <Search onRequest={() => undefined} />
        <Features />
        <Catalog />
        <Sides onChoose={() => undefined} />
        <PayOnce />
        <Stems />
        <Quotes />
        <Faq />
      </main>
    </>
  );
}
