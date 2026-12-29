import { useEffect } from 'react';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { watchPageReady } from './state/page-ready';

export function App() {
  useEffect(watchPageReady, []);

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
      </main>
    </>
  );
}
