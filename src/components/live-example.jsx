import Reveal from './reveal.jsx';
import ScrollWeight from './scroll-weight.jsx';
import ChatWidget from './chat-widget.jsx';

const SCRIPT = [
  { from: 'visitor', text: 'Do you offer weekend appointments?' },
  {
    from: 'openmate',
    text: "Yes. We're open Saturday from 9 AM–5 PM. Sunday appointments are available by request.",
  },
  { from: 'visitor', text: 'Great — how do I book one?' },
  {
    from: 'openmate',
    text: 'You can book right here, or call us at (555) 019-4432. Would you like a Saturday morning slot?',
  },
];

export default function LiveExample() {
  return (
    <section id="live-example" className="bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <Reveal>
            <ScrollWeight from={500} to={800}>
              <h2 className="max-w-xl break-words font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
                See it answer
              </h2>
            </ScrollWeight>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              A scripted example conversation, showing how the widget answers a visitor from the
              business&rsquo;s own knowledge.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-line bg-paper p-5">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <p className="text-sm font-semibold tracking-tight text-ink">Example conversation</p>
              <span className="text-xs text-muted">Riverside Dental</span>
            </div>
            <div className="mt-4">
              <ChatWidget script={SCRIPT} subtitle="Riverside Dental" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
