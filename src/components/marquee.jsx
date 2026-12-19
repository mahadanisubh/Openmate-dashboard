const QUESTIONS = [
  'Are you open on Sunday?',
  'How much does a haircut cost?',
  'Do you offer emergency plumbing?',
  'What is included in your plan?',
  'How can I get started?',
  'Where are you located?',
  "What's your cancellation policy?",
  'Do you take walk-ins?',
  'Can I book for tomorrow?',
];

export default function Marquee() {
  return (
    <section aria-label="Questions customers ask" className="bg-accent text-white">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center">
          {QUESTIONS.map((q) => (
            <li key={q} className="text-base font-medium tracking-tight text-white/90 sm:text-lg">
              {q}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
