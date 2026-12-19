'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import Reveal from './reveal.jsx';
import ScrollWeight from './scroll-weight.jsx';
import VideoModal from './video-modal.jsx';

const INSTALL_SNIPPET = `<script
  src="/widget.js"
  data-bot-id="YOUR_BOT_ID"
  defer
></script>`;

function CopyButton() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_SNIPPET);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white"
      aria-live="polite"
    >
      {copied ? (
        <>
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 10.5 8 14l8-8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Copied
        </>
      ) : (
        <>
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="8" y="8" width="9" height="9" rx="1.5" />
            <path d="M12 5.5V4.5A1.5 1.5 0 0 0 10.5 3h-6A1.5 1.5 0 0 0 3 4.5v6A1.5 1.5 0 0 0 4.5 12h1" strokeLinecap="round" />
          </svg>
          Copy
        </>
      )}
    </button>
  );
}

export default function Hero({ signedIn = false }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  // The headline gains weight as it leaves the viewport; no vertical lift — the text is registered to the banner.
  const weight = useTransform(scrollYProgress, [0, 1], [500, 900]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);

  return (
    <section id="top" ref={ref} className="relative isolate overflow-hidden">
      {/* The banner fills the viewport; the nav overlays its top rather than sitting in a bar above it. */}
      <div className="relative h-svh min-h-[560px] w-full overflow-hidden bg-ink-panel">
        <div className="animate-water-rise block h-full w-full">
          <picture className="block h-full w-full">
            <source srcSet="/hero.webp" type="image/webp" />
            <img
              src="/hero.jpg"
              alt="The OpenMate assistant answering a customer question on a business website"
              width={1600}
              height={900}
              className="block h-full w-full object-cover object-center"
              fetchPriority="high"
            />
          </picture>
        </div>

        {/* Emerald grade so the photograph reads as one image with the page, not a pasted-in picture. */}
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(130deg,rgba(10,52,40,0.32)_0%,rgba(16,60,46,0.12)_46%,rgba(15,122,90,0.14)_100%)] mix-blend-multiply"
          aria-hidden="true"
        />

        <div className="absolute inset-0 flex items-start">
          {/* The scrim releases before the image's right half so the banner reads as an asset, not a dark panel. */}
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(16,36,29,0.90)_0%,rgba(16,36,29,0.80)_42%,rgba(16,36,29,0.55)_68%,rgba(16,36,29,0)_92%)]"
            aria-hidden="true"
          />
          {/* Top padding accounts for the ~4rem nav now that the header is out of flow. */}
          <div className="relative w-full px-6 pt-30 sm:px-10 sm:pt-36 lg:px-16 lg:pt-42 xl:pt-46">
            <motion.h1
              className="font-display leading-[1.03] tracking-tight text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.4)]"
              style={reduce ? undefined : { fontWeight: weight, opacity: fade }}
            >
              <span className="block text-[clamp(1.25rem,4vw,5rem)]">Your website should answer</span>
              <span className="block text-[clamp(1.25rem,4vw,5rem)]">
                customers. <span className="text-mint">Even at 2&nbsp;AM.</span>
              </span>
            </motion.h1>

            {/* The supporting statement is set light and small so the headline carries the weight. */}
            <Reveal delay={0.06}>
              <p className="mt-6 max-w-2xl font-display text-[clamp(1rem,1.5vw,1.35rem)] font-light leading-snug tracking-[0.01em] text-white/75 [text-shadow:0_2px_10px_rgba(0,0,0,0.35)]">
                Turn your business knowledge into a{' '}
                <span className="font-normal text-white">24/7 AI assistant.</span>
              </p>
            </Reveal>

            {/* The banner's CTA sits directly under the headline — the page's single strongest ask. */}
            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center lg:mt-12">
                <a
                  href={signedIn ? '/dashboard' : '/create-assistant'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-white/15 transition-colors duration-200 hover:bg-accent-hover"
                >
                  {signedIn ? 'Go to dashboard' : 'Create your assistant'}
                </a>
                <VideoModal />
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-5 text-sm text-white/70 sm:mt-6">
                Free to start &middot; One script tag &middot; Live in about 3 minutes
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Supporting content on clean paper below the banner — nothing layered over the image. */}
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <ScrollWeight from={500} to={800}>
            <h2 className="break-words font-display text-2xl leading-[1.12] tracking-tight sm:text-4xl">
              Built for the questions you answer every day.
            </h2>
          </ScrollWeight>
        </Reveal>

        <Reveal delay={0.06}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Connect your business knowledge, add one simple script to your website, and let OpenMate
            answer your customers&rsquo; questions &mdash; even when you&rsquo;re not there.
          </p>
        </Reveal>

        {/* The whole install shown rather than described. The bot id is a placeholder: a fabricated one would be a claim the product cannot back (02 §6). */}
        <Reveal delay={0.12}>
          <div className="mt-10 max-w-xl overflow-hidden rounded-2xl border border-line bg-ink-panel">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
              <p className="text-sm font-medium text-white/60">Your install</p>
              <CopyButton />
            </div>
            <pre className="overflow-x-auto px-5 py-5 text-[13px] leading-relaxed text-white/85">
              <code>{INSTALL_SNIPPET}</code>
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
