"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AtSign,
  BadgeCheck,
  BellRing,
  Camera,
  ChevronRight,
  CircleCheck,
  Clock,
  MapPin,
  MessageSquare,
  Paintbrush,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Wrench,
} from "lucide-react";
import EstimateWizard from "@/components/EstimateWizard";

/* ------------------------------------------------------------------ */
/* Verified business data — Ivan's Collision Center, Framingham, MA   */
/* ------------------------------------------------------------------ */
const PHONE_TEL = "tel:+15082512302";
const PHONE_DISPLAY = "(508) 251-2302";
const ADDRESS = "332 Irving St, Framingham, MA 01702";
const MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=332+Irving+St,+Framingham,+MA+01702";
const MAPS_EMBED =
  "https://maps.google.com/maps?q=332%20Irving%20St%2C%20Framingham%2C%20MA%2001702&t=&z=15&ie=UTF8&iwloc=&output=embed";
const IG_URL = "https://instagram.com/ivan.collision.center";

/* Self-hosted Unsplash images (verified HTTP 200 + visually confirmed
   dark/moody). They live in public/images/ so they load from the same
   origin — no external CDN dependency, no broken-image risk.
   Relative paths (no leading slash) so they resolve on BOTH the Vercel
   root deployment and the GitHub Pages /ivans-collision/ subpath. */
const HERO_IMG = "images/hero.jpg";
const HANDS_IMG = "images/hands.jpg";
const ENGINE_IMG = "images/engine.jpg";
const PORSCHE_IMG = "images/porsche.jpg";

const SERVICES = [
  {
    icon: Wrench,
    title: "Collision & Auto Body Repair",
    copy: "Structural & panel restoration to factory specs.",
  },
  {
    icon: ShieldCheck,
    title: "Insurance Claim Handling",
    copy: "We work directly with all major insurance carriers so you don't have to fight adjusters.",
  },
  {
    icon: Paintbrush,
    title: "Factory-Match Paint & Refinishing",
    copy: "Computerized color matching and precision clear-coat finish.",
  },
  {
    icon: Camera,
    title: "Instant Photo Damage Estimates",
    copy: "Snap photos of your vehicle from your phone and get a fast estimate.",
  },
  {
    icon: Truck,
    title: "Towing Assistance & Live Repair Updates",
    copy: "Door-to-shop towing coordination and transparent status updates at every stage.",
  },
  {
    icon: Sparkles,
    title: "Auto Detailing & Restoration",
    copy: "Final post-repair polish so your car leaves looking showroom-ready.",
  },
];

const HOW_STEPS = [
  {
    n: "01",
    title: "Send Photos",
    copy: "Snap a few photos of the damage from your phone and send them in. No visit, no waiting room.",
  },
  {
    n: "02",
    title: "We Handle Insurance",
    copy: "We work directly with every major carrier, handle the adjuster, and keep you updated at every stage.",
  },
  {
    n: "03",
    title: "Factory-Match Delivery",
    copy: "Computerized color matching and a precision clear-coat finish. Your car leaves looking showroom-ready.",
  },
];

const HOURS = [
  { days: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
  { days: "Saturday", time: "8:00 AM – 12:00 PM" },
  { days: "Sunday", time: "Closed" },
];

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <Reveal>
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-crimson">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl font-bold leading-[1.08] text-pure sm:text-4xl">
        {title}
      </h2>
      {sub && <p className="mt-3 max-w-xl text-base text-steel">{sub}</p>}
    </Reveal>
  );
}

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-amber-400 text-amber-400`} />
      ))}
    </span>
  );
}

export default function Home() {
  const [showBar, setShowBar] = useState(false);
  const [openNow, setOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const now = new Date();
    const day = now.getDay(); // 0 Sun … 6 Sat
    const mins = now.getHours() * 60 + now.getMinutes();
    let open = false;
    if (day >= 1 && day <= 5) open = mins >= 8 * 60 && mins < 18 * 60;
    if (day === 6) open = mins >= 8 * 60 && mins < 12 * 60;
    setOpenNow(open);
  }, []);

  return (
    <div className="min-h-screen bg-obsidian pb-24 text-steel md:pb-0">
      {/* ======================= STICKY HEADER ======================= */}
      <header className="sticky top-0 z-50 border-b border-line bg-obsidian/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
          <a href="#top" className="flex shrink-0 items-center gap-2" aria-label="Ivan's Collision Center — back to top">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-crimson text-white">
              <Wrench className="h-4.5 w-4.5" strokeWidth={2} />
            </span>
            <span className="font-display text-sm font-extrabold leading-none text-pure sm:text-lg">
              IVAN&apos;S <span className="text-crimson">COLLISION</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-steel md:flex" aria-label="Primary">
            <a href="#services" className="transition-colors hover:text-pure">Services</a>
            <a href="#how-it-works" className="transition-colors hover:text-pure">How It Works</a>
            <a href="#reviews" className="transition-colors hover:text-pure">Reviews</a>
            <a href="#contact" className="transition-colors hover:text-pure">Contact</a>
          </nav>
          <a
            href={PHONE_TEL}
            className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-crimson px-3 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_-8px_rgba(220,38,38,0.8)] transition-colors hover:bg-crimson-deep md:px-3.5"
          >
            <Phone className="hidden h-4 w-4 md:block" />
            Call Now
          </a>
        </div>
      </header>

      {/* ======================= HERO ======================= */}
      <section id="top" className="relative flex min-h-[85svh] flex-col justify-end overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_IMG}
          alt="A finished car in a dark studio garage at Ivan's Collision Center"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/72 to-obsidian/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-12 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.2em] text-pure backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-crimson" />
              FRAMINGHAM, MA • EST. 2017
            </span>
            <h1 className="mt-5 max-w-2xl font-display text-4xl font-extrabold leading-[1.06] text-pure sm:text-6xl">
              Back to Factory
              <br className="sm:hidden" /> Perfection.
              <br />
              <span className="text-crimson">Zero Insurance
              <br className="sm:hidden" /> Stress.</span>
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-300">
              Framingham&apos;s 4.9★ rated collision &amp; paint specialists. Send
              photos from your phone and let us handle the rest.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#estimate"
                className="group flex items-center justify-center gap-2 rounded-full bg-crimson px-6 py-4 text-base font-bold text-white shadow-[0_14px_36px_-10px_rgba(220,38,38,0.8)] transition-colors hover:bg-crimson-deep"
              >
                <Camera className="h-5 w-5" />
                Get a Photo Estimate
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={PHONE_TEL}
                className="flex items-center justify-center gap-2 rounded-full border border-white/25 bg-black/40 px-6 py-4 text-base font-bold text-pure backdrop-blur transition-colors hover:border-white/50 hover:bg-black/60"
              >
                <Phone className="h-5 w-5" />
                Call {PHONE_DISPLAY}
              </a>
            </div>

            {/* Trust strip */}
            <div className="mt-9 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-black/45 backdrop-blur">
              {[
                { value: "4.9★", label: "126+ reviews" },
                { value: "BBB A+", label: "0 complaints" },
                { value: "All", label: "Insurance accepted" },
              ].map((s) => (
                <div key={s.label} className="px-2 py-3.5 text-center">
                  <p className="whitespace-nowrap font-display text-base font-extrabold leading-none text-pure sm:text-xl">
                    {s.value}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-tight text-zinc-400">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ======================= HOW IT WORKS ======================= */}
      <section id="how-it-works" className="scroll-mt-24 px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            eyebrow="How it works"
            title={
              <>
                From accident <span className="text-crimson">to keys</span> in three steps.
              </>
            }
            sub="No waiting rooms, no adjuster fights, no guesswork. This is how a repair should feel."
          />

          <Reveal delay={0.1} className="mt-8">
            <div className="relative overflow-hidden rounded-2xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HANDS_IMG}
                alt="A technician's hands doing precision bodywork"
                className="h-52 w-full object-cover sm:h-64"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 font-display text-lg font-bold text-pure">
                Factory-match paint, done in-house by people who care.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {HOW_STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="relative h-full rounded-2xl border border-line bg-carbon p-6">
                  <span className="font-display text-4xl font-extrabold text-crimson/90">
                    {s.n}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-pure">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{s.copy}</p>
                  {i < HOW_STEPS.length - 1 && (
                    <span className="absolute -right-2.5 top-1/2 hidden h-px w-5 bg-crimson/50 md:block" aria-hidden="true" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= SERVICES ======================= */}
      <section id="services" className="scroll-mt-24 border-y border-line bg-carbon/40 px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            eyebrow="What we do"
            title={
              <>
                Collision, paint &amp; care — <span className="text-crimson">all under one roof.</span>
              </>
            }
            sub="Led by Ivan Contreras. Serving Framingham & MetroWest since 2017 — 9+ years of factory-spec work."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={(i % 2) * 0.08}>
                  <div className="h-full rounded-2xl border border-line bg-carbon p-6 transition-colors hover:border-crimson/40">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-crimson/15 text-crimson">
                      <Icon className="h-5.5 w-5.5" strokeWidth={1.9} />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-pure">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-steel">{s.copy}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1} className="mt-4">
            <div className="relative overflow-hidden rounded-2xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ENGINE_IMG}
                alt="Precision mechanical craftsmanship under the hood"
                className="h-44 w-full object-cover sm:h-52"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/45 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center px-5 sm:px-8">
                <p className="font-display text-xl font-bold text-pure sm:text-2xl">
                  Computerized color matching.
                </p>
                <p className="mt-1 max-w-sm text-sm text-zinc-300">
                  Precision clear-coat finish — your paint leaves indistinguishable from factory.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ======================= ESTIMATE WIZARD ======================= */}
      <section id="estimate" className="scroll-mt-24 px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <SectionHead
            eyebrow="Instant estimate"
            title={
              <>
                Get your number in <span className="text-crimson">three taps.</span>
              </>
            }
            sub="Tell us the vehicle and the damage, add photos if you have them, and we'll call you back with a fast estimate."
          />
          <Reveal delay={0.1} className="mt-8">
            <EstimateWizard />
          </Reveal>
        </div>
      </section>

      {/* ======================= REVIEWS ======================= */}
      <section id="reviews" className="scroll-mt-24 border-y border-line bg-carbon/40 px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead
              eyebrow="Verified reviews"
              title={
                <>
                  Framingham <span className="text-crimson">trusts Ivan&apos;s.</span>
                </>
              }
            />
            <Reveal delay={0.1}>
              <div className="flex items-center gap-3 rounded-full border border-line bg-carbon px-4 py-2.5">
                <Stars />
                <span className="text-sm font-bold text-pure">4.9★</span>
                <span className="text-sm text-steel">· 126+ Google Reviews</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-8">
            <figure className="rounded-2xl border border-line bg-carbon p-6 sm:p-8">
              <Stars className="h-5 w-5" />
              <blockquote className="mt-4 font-display text-xl font-bold leading-snug text-pure sm:text-2xl">
                &ldquo;I can&apos;t say enough good things about Ivan&apos;s Collision
                Center. After my accident, I was stressed and had no idea what to
                expect, but they made the whole process so much easier.&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-crimson/15 font-display text-sm font-bold text-crimson">
                  MT
                </span>
                <span>
                  <span className="block text-sm font-bold text-pure">Maria T.</span>
                  <span className="flex items-center gap-1 text-xs text-steel">
                    <BadgeCheck className="h-3.5 w-3.5 text-crimson" /> BBB Verified
                  </span>
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl border border-line bg-carbon p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-crimson/15 text-crimson">
                  <MessageSquare className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-steel-dim">
                  Review theme
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-pure">
                  Clear communication &amp; live updates
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-steel">
                  Owners consistently praise the team for keeping them in the loop at
                  every stage of the repair — no chasing, no guessing.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-line bg-carbon p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-crimson/15 text-crimson">
                  <BellRing className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-steel-dim">
                  Review theme
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-pure">
                  Meticulous paint &amp; bodywork
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-steel">
                  Review after review calls out the factory-match finish — panels and
                  paint that look like they just left the line.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ======================= FINAL CTA BAND ======================= */}
      <section className="relative overflow-hidden px-5 py-14 sm:py-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PORSCHE_IMG}
          alt="A freshly finished car at dusk, back to factory perfection"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-obsidian/78" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60" />
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-pure sm:text-4xl">
              Your car, back to <span className="text-crimson">factory perfection.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-base text-zinc-300">
              Send photos now or call the shop — either way, the insurance stress is ours, not yours.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href="#estimate"
                className="flex items-center justify-center gap-2 rounded-full bg-crimson px-6 py-4 text-base font-bold text-white shadow-[0_14px_36px_-10px_rgba(220,38,38,0.8)] transition-colors hover:bg-crimson-deep"
              >
                <Camera className="h-5 w-5" /> Get a Photo Estimate
              </a>
              <a
                href={PHONE_TEL}
                className="flex items-center justify-center gap-2 rounded-full border border-white/25 bg-black/40 px-6 py-4 text-base font-bold text-pure backdrop-blur transition-colors hover:border-white/50"
              >
                <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ======================= LOCATION / HOURS / FOOTER ======================= */}
      <footer id="contact" className="scroll-mt-24 border-t border-line bg-carbon/40 px-5 pb-10 pt-14">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-2">
            <Reveal>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-crimson">
                  Visit the shop
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-pure sm:text-3xl">
                  332 Irving St, Framingham
                </h2>
                <p className="mt-2 flex items-start gap-2 text-sm text-steel">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                  {ADDRESS} — MA Registered Auto Body Shop
                </p>
                <div className="mt-5 overflow-hidden rounded-2xl border border-line">
                  <iframe
                    title={`Map — ${ADDRESS}`}
                    src={MAPS_EMBED}
                    className="h-56 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-carbon px-5 py-3 text-sm font-bold text-pure transition-colors hover:border-crimson/60"
                >
                  <MapPin className="h-4 w-4 text-crimson" /> Get Directions
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div>
                <div className="flex items-center gap-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-crimson">
                    Hours
                  </p>
                  {openNow !== null && (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        openNow ? "bg-emerald-500/15 text-emerald-400" : "bg-white/5 text-steel"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${openNow ? "bg-emerald-400" : "bg-steel-dim"}`}
                      />
                      {openNow ? "Open now" : "Closed now"}
                    </span>
                  )}
                </div>
                <div className="mt-3 overflow-hidden rounded-2xl border border-line bg-carbon">
                  {HOURS.map((h, i) => (
                    <div
                      key={h.days}
                      className={`flex items-center justify-between px-5 py-3.5 text-sm ${
                        i > 0 ? "border-t border-line" : ""
                      }`}
                    >
                      <span className="flex items-center gap-2 font-medium text-pure">
                        <Clock className="h-4 w-4 text-steel-dim" /> {h.days}
                      </span>
                      <span className={h.time === "Closed" ? "font-semibold text-crimson" : "text-steel"}>
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <a
                    href={PHONE_TEL}
                    className="flex items-center justify-center gap-2 rounded-full bg-crimson px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-crimson-deep"
                  >
                    <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
                  </a>
                  <a
                    href={IG_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-line bg-carbon px-4 py-3.5 text-sm font-bold text-pure transition-colors hover:border-white/30"
                  >
                    <AtSign className="h-4 w-4" /> @ivan.collision.center
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "4.9★ Google (126+ Reviews)",
                    "BBB A+ Rated (0 Complaints)",
                    "MA Registered Auto Body Shop",
                    "All Insurance Claims Handled",
                  ].map((t) => (
                    <span
                      key={t}
                      className="flex items-center gap-1.5 rounded-full border border-line bg-obsidian px-3 py-1.5 text-xs font-medium text-steel"
                    >
                      <CircleCheck className="h-3.5 w-3.5 text-crimson" /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 border-t border-line pt-6 text-center">
            <p className="font-display text-base font-extrabold tracking-wide text-pure">
              IVAN&apos;S <span className="text-crimson">COLLISION</span>
            </p>
            <p className="mt-1 text-xs text-steel-dim">
              Led by Ivan Contreras · Serving Framingham &amp; MetroWest since 2017
            </p>
            <p className="mt-4 text-[11px] tracking-wide text-steel-dim">
              Custom Mobile Preview • Built for Ivan&apos;s Collision Center
            </p>
          </div>
        </div>
      </footer>

      {/* ======================= STICKY MOBILE BOTTOM BAR ======================= */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: 90 }}
            animate={{ y: 0 }}
            exit={{ y: 90 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-obsidian/92 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden"
          >
            <div className="grid grid-cols-2 gap-3">
              <a
                href={PHONE_TEL}
                className="flex items-center justify-center gap-2 rounded-full bg-crimson px-4 py-3.5 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4" /> Call Shop
              </a>
              <a
                href="#estimate"
                className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-carbon px-4 py-3.5 text-sm font-bold text-pure"
              >
                <Camera className="h-4 w-4" /> Photo Estimate
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
