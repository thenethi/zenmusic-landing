import { useEffect, useRef } from 'react';
import ui from '../components/ui.module.css';
import { cx } from '../lib/cx';
import styles from './Faq.module.css';

const QUESTIONS = [
  {
    question: 'How long does a license take?',
    answer: 'It depends on the rights holder. Some tracks can be licensed right away, and others can take up to about a week.',
  },
  {
    question: 'Whose contract do we sign?',
    answer: 'The rights holder’s. They bring their own agreement, and you review and negotiate it on ZenMusic.',
  },
  {
    question: 'What if a song has several owners?',
    answer: 'They all join the same negotiation. Co-owners without an account can review and sign through a secure link.',
  },
  {
    question: 'Is any of the catalog made by AI?',
    answer: 'No. Every track in the ZenMusic catalog is recorded by people. AI helps with search, and catalog music isn’t used to train music generators.',
  },
  {
    question: 'What am I watching and hearing?',
    answer:
      'The scenes come from two open films by the Blender Foundation, which have no connection to ZenMusic. The tracks are made up for this demo, and your browser generates the sound.',
  },
];

export function Faq() {
  const list = useRef<HTMLDivElement>(null);

  // Phones start with every answer closed. Wide screens have room to show the first.
  useEffect(() => {
    const first = list.current?.querySelector('details');
    if (first && window.matchMedia('(min-width: 821px)').matches) first.open = true;
  }, []);

  return (
    <section id="faq" className={cx(ui.paper, styles.faq)} aria-labelledby="faq-title">
      <h2 id="faq-title">Before you ask</h2>
      <div ref={list}>
        {QUESTIONS.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
