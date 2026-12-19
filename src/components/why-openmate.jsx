import Reveal from './reveal.jsx';
import ScrollWeight from './scroll-weight.jsx';

const REASONS = [
  { title: 'Simple to launch', body: 'One script puts the assistant on your website. No complicated support platform required.', icon: 'bolt' },
  { title: 'Uses your business knowledge', body: 'OpenMate answers from the information you provide — not a generic chatbot experience.', icon: 'book' },
  { title: 'Available around the clock', body: 'Your website keeps answering questions when your team isn’t online.', icon: 'clock' },
  { title: 'Encrypted by default', body: 'Document text is encrypted with AES-256-GCM at rest, under a separate key for every tenant.', icon: 'lock' },
  { title: 'Built for small businesses', body: 'You don’t need an enterprise support team or a large software budget.', icon: 'store' },
  { title: 'Works with your brand', body: 'Make the assistant feel like part of your website, not another company’s product.', icon: 'brush' },
  { title: 'Built for agencies', body: 'Deploy assistants for multiple businesses and offer them as part of client services.', icon: 'layers' },
  { title: 'Built to stay live', body: 'The assistant is served from the edge and falls back to cached content if the API is ever down.', icon: 'shield' },
];

const PATHS = {
  bolt: 'M12 3 5 13h5l-1 8 8-11h-6l1-7Z',
  book: 'M5 5a2 2 0 0 1 2-2h11v16H7a2 2 0 0 0-2 2V5Zm0 0v14',
  clock: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  lock: 'M12 4a4 4 0 0 0-4 4v3H7v9h10v-9h-1V8a4 4 0 0 0-4-4Zm0 2a2 2 0 0 1 2 2v3h-4V8a2 2 0 0 1 2-2Z',
  store: 'M4 9h16M4 9l1-4h14l1 4M4 9v10h16V9M9 19v-5h6v5',
  brush: 'M9 15c-2 0-3 2-3 4 3 0 5-1 5-3M9 15l8-9a2 2 0 0 1 3 3l-9 8',
  layers: 'M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5M3 17l9 5 9-5',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z',
};

export default function WhyOpenMate() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <ScrollWeight from={500} to={800}>
            <h2 className="max-w-3xl break-words font-display text-2xl leading-[1.08] tracking-tight sm:text-5xl">
              Business-focused from the <span className="text-mint">first script tag</span>
            </h2>
          </ScrollWeight>
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.06}>
              <div>
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={PATHS[r.icon]} />
                </svg>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
