import { DownloadPdfButton } from "./components/DownloadPdfButton";
import { bookMeta, sections, dailyPractices, quotes } from "./content/summary";

const timeline = [
  {
    label: "चरण 1",
    title: "साफ़ दृष्टि",
    detail: "अपनी इच्छा को वर्तमान काल में लिखें और प्रतिदिन पढ़ें।",
  },
  {
    label: "चरण 2",
    title: "विश्वास की पुष्टि",
    detail: "विचार और भाव को संरेखित करने के लिए प्रतिज्ञान का अभ्यास करें।",
  },
  {
    label: "चरण 3",
    title: "कृतज्ञ कर्म",
    detail: "प्रेरित कार्रवाई करें और परिणाम के प्रति आभार व्यक्त करें।",
  },
];

function SectionCard({
  title,
  excerpt,
  keyIdeas,
}: {
  title: string;
  excerpt: string;
  keyIdeas: string[];
}) {
  return (
    <article className="group relative flex flex-col gap-6 rounded-3xl border border-rust/10 bg-white/90 p-8 shadow-2xl shadow-rust/10 transition hover:-translate-y-1 hover:shadow-rust/20">
      <div className="absolute inset-x-12 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-rust via-dusk to-rust transition duration-500 group-hover:scale-x-100" />
      <header>
        <h3 className="font-display text-2xl font-semibold tracking-wide text-dusk">{title}</h3>
        <p className="mt-4 text-base leading-relaxed text-dusk/80">{excerpt}</p>
      </header>
      <ul className="space-y-3 text-sm leading-relaxed text-dusk/90">
        {keyIdeas.map((idea) => (
          <li key={idea} className="relative pl-6">
            <span className="absolute left-0 top-2 h-2 w-2 rounded-full bg-rust shadow-sm shadow-rust/50" />
            {idea}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Page() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 pb-24 pt-20">
      <section className="relative overflow-hidden rounded-[36px] bg-parchment/90 px-10 py-14 shadow-page">
        <div className="absolute inset-0 -translate-y-6 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.7),_transparent)]" />
        <div className="relative grid gap-12 lg:grid-cols-[3fr_2fr]">
          <div className="flex flex-col gap-6">
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-rust/30 bg-white/80 px-4 py-1 text-xs tracking-[0.25em] text-dusk uppercase">
              Law of Attraction
            </span>
            <h1 className="font-display text-4xl font-bold tracking-tight text-dusk md:text-5xl">
              {bookMeta.title} · हिन्दी सारांश
            </h1>
            <p className="text-lg leading-relaxed text-dusk/80">{bookMeta.premise}</p>
            <p className="max-w-2xl text-sm leading-relaxed text-dusk/70">{bookMeta.translatorNote}</p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <DownloadPdfButton />
              <div className="rounded-full border border-dusk/10 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-dusk/60">
                रहस्य खोजें · विश्वास करें · आकर्षित करें
              </div>
            </div>
          </div>
          <div className="relative flex flex-col gap-6 rounded-3xl border border-dusk/10 bg-gradient-to-br from-white/90 via-parchment/80 to-white/90 p-8 text-sm leading-relaxed text-dusk/80">
            <div className="absolute inset-0 rounded-3xl border border-white/60" />
            <div className="relative">
              <h2 className="font-display text-xl font-semibold text-dusk">तीन स्वर्ण सूत्र</h2>
              <ol className="mt-4 space-y-3">
                {timeline.map((step) => (
                  <li key={step.label} className="rounded-2xl border border-white/60 bg-white/70 p-4 backdrop-blur">
                    <p className="text-xs uppercase tracking-[0.3em] text-rust/80">{step.label}</p>
                    <p className="mt-1 font-semibold text-dusk">{step.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-dusk/70">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative rounded-2xl border border-dusk/10 bg-dusk/90 p-5 text-parchment shadow-lg">
              <p className="text-xs uppercase tracking-[0.35em] text-parchment/80">दैनिक मंत्र</p>
              <p className="mt-2 text-lg leading-relaxed">&ldquo;मैं अपने विचारों से अपनी वास्तविकता रचता हूँ और हर क्षण कृतज्ञता से भरता हूँ।&rdquo;</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        {sections.map((section) => (
          <SectionCard key={section.id} title={section.title} excerpt={section.excerpt} keyIdeas={section.keyIdeas} />
        ))}
      </section>

      <section className="grid gap-10 rounded-[32px] border border-rust/15 bg-white/95 p-10 shadow-2xl shadow-rust/10 md:grid-cols-[2fr_3fr]">
        <div className="space-y-6">
          <h2 className="font-display text-3xl font-semibold text-dusk">दैनिक साधना तालिका</h2>
          <p className="text-sm leading-relaxed text-dusk/70">
            यह तालिका मन, शरीर और ऊर्जा को आकर्षण के सिद्धांत से संरेखित करने के लिए तैयार की गई है। इसे अपनी जीवनशैली के अनुसार समायोजित करें और इसे कम से कम 21 दिनों तक निरंतर दोहराएँ।
          </p>
          <div className="space-y-4">
            {dailyPractices.map((practice) => (
              <div key={practice.time} className="rounded-2xl border border-dusk/10 bg-parchment/60 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-rust/80">{practice.time}</p>
                <h3 className="mt-1 font-display text-xl text-dusk">{practice.focus}</h3>
                <p className="mt-3 text-sm leading-relaxed text-dusk/75">{practice.details}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-6">
          {quotes.map((quote) => (
            <figure key={quote.text} className="relative overflow-hidden rounded-3xl border border-rust/20 bg-gradient-to-br from-dusk via-dusk/90 to-rust/90 p-8 text-parchment shadow-xl">
              <span className="absolute right-8 top-8 text-6xl text-parchment/20">“</span>
              <blockquote className="relative text-lg leading-relaxed">
                {quote.text}
              </blockquote>
              <figcaption className="mt-6 text-xs uppercase tracking-[0.3em] text-parchment/80">
                {quote.source}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-rust/90 via-dusk to-dusk/95 p-12 text-parchment shadow-2xl">
        <div className="absolute inset-0 opacity-20">
          <div className="book-texture h-full w-full" />
        </div>
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-display text-3xl font-semibold">अपनी ऊर्जा को इरादे से संचालित करें</h2>
            <p className="text-sm leading-relaxed text-parchment/80">
              जिस क्षण आप अपने विचारों की दिशा बदलते हैं, उसी क्षण आपके जीवन की दिशा बदलने लगती है। यह सारांश आपको सकारात्मक भाव और विश्वास की बारीक समझ देता है — इसे व्यवहार में लाने का साहस आपका है।
            </p>
          </div>
          <DownloadPdfButton />
        </div>
      </section>
    </main>
  );
}
