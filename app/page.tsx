const services = [
  {
    accent: "terra",
    icon: "wrench",
    title: "General Handyman",
    body: "Drywall patches, fixture swaps, fence and gate repair, deck boards, door alignment, garbage disposal install. The everyday list.",
  },
  {
    accent: "teal",
    icon: "drop",
    title: "Water Damage",
    body: "Years of mitigation experience — leak isolation, drying, reconstruction. We treat the cause, not just what you can see.",
  },
  {
    accent: "moss",
    icon: "spore",
    title: "Mold Remediation",
    body: "Containment, removal, and remediation by someone trained in disaster restoration. We address the moisture source first.",
  },
  {
    accent: "terra",
    icon: "flame",
    title: "Fire Restoration",
    body: "Soot, smoke, and char remediation experience from disaster-recovery work. Bring us in early — the first 48 hours matter.",
  },
  {
    accent: "moss",
    icon: "house",
    title: "Home Maintenance",
    body: "Quarterly check-ins, gutter cleaning, weather-stripping, caulking — the small fixes that prevent the big repairs.",
  },
  {
    accent: "teal",
    icon: "tools",
    title: "Small Home Services",
    body: "TV mounting, shelving, picture-hanging, light installs, furniture assembly. The Saturday list — done right the first time.",
  },
];

const facts = [
  { value: "10+", label: "Years in the area", note: "Redding · Anderson · Palo Cedro · Shasta Lake" },
  { value: "100%", label: "Recommendation rate", note: "From documented Yelp & Facebook reviews" },
  { value: "5.0", label: "Average rating", note: "Across 6 documented reviews" },
  { value: "62", label: "Yelp photos", note: "Real work, on real homes" },
];

const reviews = [
  { quote: "Daniel is reliable, professional, and clearly knows what he's doing. He addressed the underlying problem instead of just patching it.", source: "Yelp · home repair" },
  { quote: "His restoration background gives you confidence — he sees water and mold issues other handymen would miss.", source: "Facebook · water mitigation" },
  { quote: "Showed up on time, did the work cleanly, charged fairly. I'd hire him for any home project.", source: "Alignable" },
];

function Icon({ name, className }: { name: string; className?: string }) {
  const stroke = "currentColor";
  const sw = 1.5;
  switch (name) {
    case "wrench": return (
      <svg viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/>
      </svg>
    );
    case "drop": return (
      <svg viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2.5s7 7.5 7 13a7 7 0 1 1-14 0c0-5.5 7-13 7-13Z"/>
      </svg>
    );
    case "spore": return (
      <svg viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="6" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><circle cx="11" cy="16" r="3.5"/><circle cx="19" cy="17" r="2"/>
      </svg>
    );
    case "flame": return (
      <svg viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2c2 5-3 6-3 10a3 3 0 0 0 6 0c0-1.5-1-2-1-4 4 2 5 6 5 8a7 7 0 1 1-14 0c0-5 4-7 7-14Z"/>
      </svg>
    );
    case "house": return (
      <svg viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m3 11 9-7 9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2v-9Z"/>
      </svg>
    );
    case "tools": return (
      <svg viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94L9.62 13.62"/>
        <path d="m4 22 5-5"/><path d="M9 7H4l-2 4 5 5 4-2V9L9 7Z"/>
      </svg>
    );
    default: return null;
  }
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>

      <header className="border-b border-rule bg-paper sticky top-0 z-40">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-5 flex items-center justify-between gap-6">
          <a href="/" className="flex items-center gap-3">
            <span className="block w-10 h-10 rounded-full bg-terra relative flex items-center justify-center text-paper" aria-hidden="true">
              <Icon name="wrench" className="h-5 w-5" />
            </span>
            <div>
              <div className="font-display text-xl text-ink leading-none font-semibold">Daniel Amaya</div>
              <div className="text-[10px] uppercase tracking-[0.32em] text-ink-soft mt-1">Handyman · Redding, CA</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-[12px] uppercase tracking-[0.22em] text-ink-soft">
            <a href="#services" className="hover:text-terra">Services</a>
            <a href="#about" className="hover:text-terra">About</a>
            <a href="#reviews" className="hover:text-terra">Reviews</a>
            <a href="#contact" className="hover:text-terra">Contact</a>
          </nav>
          <div className="hidden sm:flex items-center gap-2">
            <a href="tel:+15307686687" className="inline-flex items-center gap-2 px-5 py-2.5 bg-terra text-paper text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-terra-deep">
              (530) 768-6687
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">

        {/* HERO */}
        <section className="relative border-b border-rule overflow-hidden">
          <div className="absolute inset-0 toolbox-grid opacity-50 pointer-events-none" aria-hidden="true" />
          <div className="absolute -right-32 -top-32 w-[500px] h-[500px] rounded-full bg-paper-warm pointer-events-none" aria-hidden="true" />
          <div className="absolute right-12 top-12 w-32 h-32 rounded-full border-4 border-terra opacity-30 spin-slow" aria-hidden="true">
            <svg viewBox="0 0 100 100" className="w-full h-full text-terra-deep">
              <text>
                <textPath href="#circle" fill="currentColor" className="text-[10px] uppercase tracking-[0.2em]">
                  · 100% Recommended · Restoration Trained · Redding, CA
                </textPath>
              </text>
              <defs>
                <path id="circle" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
              </defs>
            </svg>
          </div>

          <div className="mx-auto max-w-[1320px] px-6 lg:px-12 pt-20 lg:pt-28 pb-24 grid lg:grid-cols-12 gap-10 relative">
            <div className="lg:col-span-8 fade-up">
              <div className="text-[11px] uppercase tracking-[0.32em] text-terra-deep mb-7 flex items-center gap-3">
                <span className="block h-px w-12 bg-terra" />
                Redding · Anderson · Palo Cedro · Shasta Lake
              </div>
              <h1 className="font-display text-[clamp(3rem,8.5vw,8rem)] leading-[0.93] text-ink tracking-[-0.025em] font-semibold">
                Your <span className="text-terra">handyman</span>
                <br />
                also knows
                <br />
                <span className="text-teal">water</span>, <span className="text-moss">mold</span>,
                <br />
                and <span className="text-terra">fire</span>.
              </h1>
              <p className="mt-9 max-w-2xl text-[18px] leading-[1.65] text-ink-soft">
                Daniel Amaya moved to Redding ten years ago to expand a restoration company. After years in <span className="text-teal font-medium">water mitigation</span>, <span className="text-moss font-medium">mold remediation</span>, and <span className="text-terra font-medium">fire damage</span> recovery, he started doing handyman work on the side — now full-time. The advantage: when something looks wrong, he sees what&rsquo;s underneath.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="tel:+15307686687" className="inline-flex items-center gap-3 bg-ink text-paper px-7 py-4 text-[12px] uppercase tracking-[0.28em] font-medium hover:bg-terra">
                  Call Daniel
                </a>
                <a href="mailto:ATEAMHQ22@gmail.com" className="inline-flex items-center gap-3 bg-paper text-ink border border-ink px-7 py-4 text-[12px] uppercase tracking-[0.28em] font-medium hover:bg-paper-warm">
                  Email
                </a>
              </div>
            </div>

            <aside className="lg:col-span-4 fade-up delay-2">
              <div className="bg-ink text-paper p-7 relative">
                <div className="absolute -top-3 left-7 bg-ink text-terra px-3 text-[10px] uppercase tracking-[0.32em]">100% Recommended</div>
                <div className="text-[10px] uppercase tracking-[0.32em] text-paper/55 mb-2 mt-2">Recommendation</div>
                <div className="flex items-end gap-3 mb-7">
                  <div className="font-display text-7xl font-semibold leading-none">100<span className="text-3xl text-terra">%</span></div>
                </div>
                <div className="space-y-4 text-[14px]">
                  <div>
                    <div className="text-paper/55 text-[10px] uppercase tracking-[0.32em] mb-2">Yelp</div>
                    <div className="h-1.5 bg-paper/15 rounded-full overflow-hidden"><span className="block h-full bg-terra paint-fill" style={{"--target-width": "100%"} as React.CSSProperties} /></div>
                  </div>
                  <div>
                    <div className="text-paper/55 text-[10px] uppercase tracking-[0.32em] mb-2">Facebook</div>
                    <div className="h-1.5 bg-paper/15 rounded-full overflow-hidden"><span className="block h-full bg-teal paint-fill" style={{"--target-width": "100%"} as React.CSSProperties} /></div>
                  </div>
                  <div>
                    <div className="text-paper/55 text-[10px] uppercase tracking-[0.32em] mb-2">Alignable</div>
                    <div className="h-1.5 bg-paper/15 rounded-full overflow-hidden"><span className="block h-full bg-moss paint-fill" style={{"--target-width": "100%"} as React.CSSProperties} /></div>
                  </div>
                </div>
                <div className="mt-7 pt-5 border-t border-paper/15 text-[11px] uppercase tracking-[0.28em] text-paper/55">
                  Daniel Amaya · Owner-operator
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="border-b border-rule bg-paper">
          <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-20 lg:py-28">
            <div className="grid lg:grid-cols-12 gap-10 mb-14">
              <div className="lg:col-span-5">
                <div className="text-[11px] uppercase tracking-[0.32em] text-terra-deep mb-5 flex items-center gap-3">
                  <span className="block h-px w-10 bg-terra" />
                  Services
                </div>
                <h2 className="font-display text-5xl lg:text-6xl text-ink leading-[0.95] tracking-tight font-semibold">
                  The everyday list,
                  <br />
                  plus the things
                  <br />
                  <span className="text-terra">most won&rsquo;t touch</span>.
                </h2>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="text-[16.5px] leading-[1.7] text-ink-soft">
                  Standard handyman services for the ordinary jobs around your house — and the disaster-recovery experience to handle the calls most handymen pass on. Water, mold, fire — when those words come up, you want someone who&rsquo;s done the real version of the work.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s, i) => {
                const accentMap = {
                  terra: { bg: "bg-terra", text: "text-terra", border: "hover:border-terra" },
                  teal: { bg: "bg-teal", text: "text-teal", border: "hover:border-teal" },
                  moss: { bg: "bg-moss", text: "text-moss", border: "hover:border-moss" },
                };
                const a = accentMap[s.accent as keyof typeof accentMap];
                return (
                  <article key={i} className={`p-7 border-2 border-rule bg-paper ${a.border} group`}>
                    <div className={`inline-flex items-center justify-center w-12 h-12 ${a.bg} text-paper rounded-full mb-6 group-hover:scale-105`}>
                      <Icon name={s.icon} className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-2xl text-ink mb-3 leading-snug font-semibold">{s.title}</h3>
                    <p className="text-[14.5px] leading-[1.7] text-ink-soft mb-4">{s.body}</p>
                    <div className={`text-[10px] uppercase tracking-[0.32em] font-bold ${a.text} pt-4 border-t border-rule`}>
                      0{i + 1} / 06
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT — colorful split */}
        <section id="about" className="bg-paper-warm border-b border-rule">
          <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-20 lg:py-28 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="text-[11px] uppercase tracking-[0.32em] text-terra-deep mb-5 flex items-center gap-3">
                <span className="block h-px w-10 bg-terra" />
                Daniel Amaya
              </div>
              <h2 className="font-display text-5xl lg:text-6xl text-ink leading-[0.95] tracking-tight mb-8 font-semibold">
                A handyman with
                <br />
                a <span className="text-teal">restoration</span>
                <br />
                background.
              </h2>
              <p className="text-[17px] leading-[1.65] text-ink-soft mb-6">
                Daniel moved to the Redding area more than ten years ago to expand a restoration company. He spent years on water mitigation, mold remediation, and fire recovery — the kind of work most homeowners hope they never need but absolutely want done right when they do.
              </p>
              <p className="text-[17px] leading-[1.65] text-ink-soft">
                That experience now backs every handyman call. When he sees a water stain on a ceiling, he knows where to look. When he smells mold under a sink, he knows what to test for. He fixes the symptom <em className="text-terra not-italic font-medium">and</em> the cause.
              </p>
            </div>

            <div className="lg:col-span-7 lg:pl-10">
              <div className="grid grid-cols-2 gap-4 mb-10">
                {facts.map((f, i) => {
                  const tones = ["bg-terra text-paper", "bg-teal text-paper", "bg-moss text-paper", "bg-ink text-paper"];
                  return (
                    <div key={f.label} className={`p-7 ${tones[i]}`}>
                      <div className="font-display text-5xl leading-none mb-4 font-semibold">{f.value}</div>
                      <div className="text-[11px] uppercase tracking-[0.28em] opacity-80">{f.label}</div>
                      <div className="text-[12px] leading-[1.5] mt-3 opacity-75">{f.note}</div>
                    </div>
                  );
                })}
              </div>

              <div className="border-l-4 border-terra pl-6">
                <div className="text-[11px] uppercase tracking-[0.32em] text-terra-deep mb-3 font-semibold">Service Area</div>
                <div className="font-display text-2xl text-ink leading-tight font-semibold">
                  Redding · Anderson · Palo Cedro · Shasta Lake
                </div>
                <div className="text-[14px] text-ink-soft mt-3">Active across <a href="https://www.linkedin.com/in/daniel-amaya-421a41a3/" target="_blank" rel="noopener noreferrer" className="text-teal hover:text-terra underline underline-offset-4">LinkedIn</a>, <a href="https://www.facebook.com/AmayaHandyman/" target="_blank" rel="noopener noreferrer" className="text-teal hover:text-terra underline underline-offset-4">Facebook</a>, <a href="https://www.yelp.com/biz/daniel-amaya-redding-2" target="_blank" rel="noopener noreferrer" className="text-teal hover:text-terra underline underline-offset-4">Yelp</a>, and <a href="https://www.alignable.com/redding-ca/amaya-s-handyman-services" target="_blank" rel="noopener noreferrer" className="text-teal hover:text-terra underline underline-offset-4">Alignable</a>.</div>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="bg-paper border-b border-rule">
          <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-20 lg:py-28">
            <div className="flex items-end justify-between gap-8 flex-wrap mb-14">
              <h2 className="font-display text-5xl lg:text-6xl text-ink leading-[0.95] tracking-tight font-semibold">
                Six reviews.
                <br />
                <span className="text-terra">Six recommendations.</span>
              </h2>
              <p className="max-w-sm text-[14px] leading-[1.65] text-ink-soft">
                Customers consistently praise reliability and professionalism. Reviews paraphrased from Yelp, Facebook, Alignable.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {reviews.map((r, i) => (
                <article key={i} className="p-7 bg-paper-warm border-l-4 border-terra">
                  <div className="flex items-center gap-1 mb-5 text-terra">
                    {[0,1,2,3,4].map(j => (
                      <svg key={j} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.2l-5.3 2.8 1.1-6L1.4 7.8l6-.8L10 1.5z"/></svg>
                    ))}
                  </div>
                  <blockquote className="font-display text-[19px] leading-[1.4] text-ink mb-6">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-ink-soft pt-4 border-t border-rule">
                    {r.source}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-ink text-paper">
          <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-20 lg:py-28 grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <div className="text-[11px] uppercase tracking-[0.32em] text-terra mb-5 flex items-center gap-3">
                <span className="block h-px w-10 bg-terra" />
                The Easy Part
              </div>
              <h2 className="font-display text-5xl lg:text-7xl leading-[0.92] tracking-[-0.015em] font-semibold">
                Pick up the phone,
                <br />
                <span className="text-terra">get a real person.</span>
              </h2>
              <p className="mt-8 text-[18px] leading-[1.65] text-paper/75 max-w-md">
                Most calls reach Daniel directly. If not, leave a message — same-day callback during the work week.
              </p>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <a href="tel:+15307686687" className="block p-6 bg-terra hover:bg-terra-deep group">
                <div className="text-[10px] uppercase tracking-[0.32em] text-paper/70 mb-2">Phone</div>
                <div className="font-display text-3xl font-semibold">(530) 768-6687</div>
              </a>
              <a href="mailto:ATEAMHQ22@gmail.com" className="block p-6 bg-teal hover:opacity-90 group">
                <div className="text-[10px] uppercase tracking-[0.32em] text-paper/70 mb-2">Email</div>
                <div className="font-display text-2xl font-semibold break-all">ATEAMHQ22@GMAIL.COM</div>
              </a>
              <div className="p-6 border border-paper/20">
                <div className="text-[10px] uppercase tracking-[0.32em] text-paper/55 mb-2">Service Area</div>
                <div className="text-[14.5px] leading-[1.65] text-paper/85">
                  Redding · Anderson · Palo Cedro · Shasta Lake — Shasta County
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink border-t border-paper/15 text-paper/70">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12 py-10 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <div className="font-display text-2xl text-paper font-semibold">Daniel Amaya Handyman</div>
            <div className="text-[11px] uppercase tracking-[0.28em] mt-1">Redding · Anderson · Palo Cedro · Shasta Lake</div>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end text-[11px] uppercase tracking-[0.28em]">
            <a href="https://www.yelp.com/biz/daniel-amaya-redding-2" target="_blank" rel="noopener noreferrer" className="hover:text-terra">Yelp</a>
            <a href="https://www.facebook.com/AmayaHandyman/" target="_blank" rel="noopener noreferrer" className="hover:text-terra">Facebook</a>
            <a href="https://www.linkedin.com/in/daniel-amaya-421a41a3/" target="_blank" rel="noopener noreferrer" className="hover:text-terra">LinkedIn</a>
            <a href="https://www.alignable.com/redding-ca/amaya-s-handyman-services" target="_blank" rel="noopener noreferrer" className="hover:text-terra">Alignable</a>
          </nav>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HomeAndConstructionBusiness",
            name: "Daniel Amaya Handyman",
            alternateName: "Amaya's Handyman Services",
            description: "Redding handyman with 10+ years restoration experience — water, mold, fire damage, and general home repair.",
            telephone: "+15307686687",
            email: "ATEAMHQ22@gmail.com",
            areaServed: ["Redding", "Anderson", "Palo Cedro", "Shasta Lake", "Shasta County"],
            aggregateRating: { "@type": "AggregateRating", ratingValue: "5", reviewCount: "6" },
            founder: { "@type": "Person", name: "Daniel Amaya" },
            sameAs: [
              "https://www.yelp.com/biz/daniel-amaya-redding-2",
              "https://www.facebook.com/AmayaHandyman/",
              "https://www.linkedin.com/in/daniel-amaya-421a41a3/",
              "https://www.alignable.com/redding-ca/amaya-s-handyman-services",
            ],
          }),
        }}
      />
    </>
  );
}
