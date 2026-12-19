import Reveal from './reveal.jsx';
import ScrollWeight from './scroll-weight.jsx';

// The two lists share a shape on purpose so the difference reads as friction removed, not more steps added.
const BEFORE = [
  { label: 'Has a question', note: 'the visitor arrives with intent' },
  { label: 'Searches your website', note: 'hunting pages for an answer' },
  { label: 'Comes up empty', note: 'the answer was never written down' },
  { label: 'Sends a message', note: 'now waiting on a reply' },
  { label: 'Waits', note: 'possibly until tomorrow' },
];
const AFTER = [
  { label: 'Has a question', note: 'the same intent, unchanged' },
  { label: 'Asks OpenMate', note: 'right where they already are' },
  { label: 'Gets an answer', note: 'from your own knowledge base' },
  { label: 'Continues', note: 'booked, decided, on their way' },
];

function Flow({ steps, tone }) {
  const accent = tone === 'after';
  return (
    <ol className="relative flex flex-col">
      {/* One rail joins the markers, so the list reads as a single path rather than a list. */}
      <span
        className={`absolute bottom-[20px] left-[3px] top-[20px] w-px ${accent ? 'bg-accent/30' : 'bg-line-strong'}`}
        aria-hidden="true"
      />
      {steps.map((s) => (
        <li key={s.label} className="relative flex items-start gap-4 py-2.5">
          <span
            className={`relative z-10 mt-[7px] h-2 w-2 shrink-0 rounded-full ${accent ? 'bg-accent' : 'bg-faint'}`}
            aria-hidden="true"
          />
          <span className="pt-0.5">
            <span className={`block ${accent ? 'font-medium text-ink' : 'text-muted'}`}>{s.label}</span>
            <span className={`mt-0.5 block text-sm ${accent ? 'text-accent-hover' : 'text-muted'}`}>
              {s.note}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function BeforeAfter() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <Reveal>
        <ScrollWeight from={500} to={800}>
          <h2 className="max-w-2xl break-words font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
            How it helps your business
          </h2>
        </ScrollWeight>
      </Reveal>

      <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-muted">Before OpenMate</p>
            <div className="mt-5">
              <Flow steps={BEFORE} tone="before" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-accent-hover">With OpenMate</p>
            <div className="mt-5">
              <Flow steps={AFTER} tone="after" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
