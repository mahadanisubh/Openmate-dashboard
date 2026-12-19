import Reveal from './reveal.jsx';
import ScrollWeight from './scroll-weight.jsx';

export default function FinalCta({ signedIn = false }) {
  return (
    <section id="cta" className="relative overflow-hidden bg-ink-panel">
      {/* Token-based wash replacing the export's hardcoded orange gradient (the brief forbids the generic AI gradient). */}
      <div className="pointer-events-none absolute inset-0 bg-accent/25 opacity-20" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-5 py-24 text-center text-white sm:px-8 lg:py-32">
        <Reveal>
          <ScrollWeight from={500} to={900}>
            <h2 className="break-words font-display text-lg leading-[1.06] tracking-tight sm:text-4xl">
              Your customers have questions.{' '}
              <span className="text-accent-soft">Give them somewhere to ask.</span>
            </h2>
          </ScrollWeight>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-white/90 sm:text-xl">
            OpenMate helps your website answer customers, support visitors and represent your business &mdash; even when
            you&rsquo;re away.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mt-11 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={signedIn ? '/dashboard' : '/create-assistant'}
              className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-base font-semibold text-white ring-1 ring-white/20 transition-colors duration-200 hover:bg-accent-hover"
            >
              {signedIn ? 'Go to dashboard' : 'Create your assistant'}
            </a>
            <a
              href="#live-example"
              className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/5 px-8 py-4 text-base font-semibold text-white transition-colors duration-200 hover:border-white/70 hover:bg-white/15"
            >
              See an example
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
