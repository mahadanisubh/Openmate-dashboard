import Reveal from './reveal.jsx';
import ScrollWeight from './scroll-weight.jsx';

const STEPS = [
  {
    title: 'Add your documents',
    body: 'Upload your PDF or plain-text files. OpenMate answers from the information you provide, not a generic script.',
  },
  {
    title: 'Copy one script tag',
    body: 'Paste the snippet into your website. The chat widget loads there and opens when a visitor asks a question.',
  },
  {
    title: 'Answer customers, day and night',
    body: 'Visitors ask in the chat and get answers from your own business knowledge, around the clock.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <Reveal>
        <ScrollWeight from={500} to={800}>
          <h2 className="max-w-2xl break-words font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
            How OpenMate works
          </h2>
        </ScrollWeight>
      </Reveal>

      <ol className="mt-14 flex max-w-2xl flex-col gap-8">
        {STEPS.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.06}>
              <h3 className="font-display text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 max-w-lg leading-relaxed text-muted">{step.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
