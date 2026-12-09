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
/* Verified business data: Ivan's Collision Center, Framingham, MA   */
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
   origin: no external CDN dependency, no broken-image risk.
   Relative paths (no leading slash) so they resolve on BOTH the Vercel
   root deployment and the GitHub Pages /ivans-collision/ subpath. */
const HERO_IMG = "images/hero.jpg";
const PAINT_BOOTH_IMG = "images/paint-booth.jpg";
const CLEAR_COAT_IMG = "images/clear-coat.jpg";
const PORSCHE_IMG = "images/porsche.jpg";
/* Real shop logo: the red/white IC monogram from Ivan's own Instagram
   profile (@ivan.collision.center). Background removed to transparent;
   the black of the original mark is reversed to white so it stays crisp
   on the dark header/footer. Self-hosted, same as the other images. */
const LOGO_IMG = "images/logo.png";

const SERVICES = [
  {
    icon: Wrench,
    title: "Collision & Auto Body Repair",
    copy: "Structural and panel repair back to factory specs.",
  },
  {
    icon: ShieldCheck,
    title: "Insurance Claim Handling",
    copy: "We work directly with your insurance company so you do not have to fight adjusters.",
  },
  {
    icon: Paintbrush,
    title: "Factory-Match Paint & Refinishing",
    copy: "Computerized color matching and a precision clear-coat finish.",
  },
  {
    icon: Camera,
    title: "Instant Photo Damage Estimates",
    copy: "Snap photos of your vehicle from your phone and get a fast estimate.",
  },
  {
    icon: Truck,
    title: "Towing Assistance & Live Repair Updates",
    copy: "Door-to-shop towing coordination and status updates at every stage.",
  },
  {
    icon: Sparkles,
    title: "Auto Detailing & Restoration",
    copy: "A final post-repair polish so your car leaves looking its best.",
  },
];

const HOW_STEPS = [
  {
    n: "01",
    title: "Send Your Photos",
    copy: "Snap a few pictures of the damage on your phone and send them through our form below.",
  },
  {
    n: "02",
    title: "We Deal With Insurance",
    copy: "Give us your claim number. We send the estimate, handle adjuster supplements, and keep you updated.",
  },
  {
    n: "03",
    title: "Repair & Color Match",
    copy: "We fix the bodywork, match your factory paint code in-house, and call you when your keys are ready.",
  },
];

const HOURS = [
  { days: "Monday - Friday", time: "8:00 AM - 6:00 PM" },
  { days: "Saturday", time: "8:00 AM - 12:00 PM" },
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
  const [estimateVisible, setEstimateVisible] = useState(false);
  const [openNow, setOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Smart-hide the sticky mobile bar while the estimate wizard (or its
     confirmation card) is on screen, so it never covers the wizard's
     Continue button or doubles the red Call Ivan's Now button. */
  useEffect(() => {
    const el = document.getElementById("estimate");
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setEstimateVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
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
          <a href="#top" className="flex shrink-0 items-center gap-2" aria-label="Ivan's Collision Center: back to top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LOGO_IMG}
              alt="Ivan's Collision Center logo"
              className="h-8 w-8 shrink-0"
              loading="eager"
            />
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
              Framingham <span className="text-crimson">Collision Repair</span> &amp; Auto Paint.
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-300">
              Had an accident? Send photos from your phone for a fast estimate.
              Under Massachusetts law, you have the right to choose your own
              body shop, and we work directly with your insurance company.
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
            title="How we get you back on the road"
            sub="Three straightforward steps from first photo to pickup."
          />

          <Reveal delay={0.1} className="mt-8">
            <div className="relative overflow-hidden rounded-2xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PAINT_BOOTH_IMG}
                alt="A technician spray-painting a car hood inside the paint booth"
                className="h-52 w-full object-cover sm:h-64"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 font-display text-lg font-bold text-pure">
                In-house color matching and clear-coat refinishing.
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
            title="Collision, paint, and bodywork in Framingham."
            sub="Run by Ivan Contreras since 2017. Registered Massachusetts auto body shop handling all makes, models, and insurance claims."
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
                src={CLEAR_COAT_IMG}
                alt="Machine polishing a glossy black car after paintwork"
                className="h-44 w-full object-cover sm:h-52"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/45 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center px-5 sm:px-8">
                <p className="font-display text-xl font-bold text-pure sm:text-2xl">
                  Computerized color matching.
                </p>
                <p className="mt-1 max-w-sm text-sm text-zinc-300">
                  A precision clear-coat finish, matched to your factory paint code.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ======================= MA RIGHT TO CHOOSE ======================= */}
      <section className="px-5">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex items-start gap-3 rounded-2xl border border-crimson/30 bg-crimson/10 p-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
              <p className="text-sm leading-relaxed text-pure">
                <span className="font-bold">Know Your MA Rights:</span>{" "}
                Insurance companies cannot force you to use their preferred
                shop. Tell your adjuster you chose Ivan&apos;s Collision Center
                in Framingham, and we handle the rest.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ======================= ESTIMATE WIZARD ======================= */}
      <section id="estimate" className="scroll-mt-24 px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <SectionHead
            eyebrow="Instant estimate"
            title="Get a photo estimate."
            sub="Tell us the vehicle and the damage, add photos if you have them, and we will call you back with a fast estimate."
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
              title="What Framingham owners say."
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
                  Owners say the shop keeps them updated at every stage of the
                  repair. You always know where your car stands.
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
                  Owners keep mentioning the same thing: the paint matches and the
                  panels fit right.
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
          alt="A freshly finished car at dusk"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-obsidian/78" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60" />
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-pure sm:text-4xl">
              Need an estimate <span className="text-crimson">today?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-base text-zinc-300">
              Upload photos in under two minutes or call the shop directly.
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
                  {ADDRESS} · MA Registered Auto Body Shop
                </p>
                <div className="mt-5 overflow-hidden rounded-2xl border border-line">
                  <iframe
                    title={`Map: ${ADDRESS}`}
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
            <div className="flex items-center justify-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={LOGO_IMG}
                alt="Ivan's Collision Center logo"
                className="h-7 w-7 shrink-0"
                loading="lazy"
              />
              <p className="font-display text-base font-extrabold tracking-wide text-pure">
                IVAN&apos;S <span className="text-crimson">COLLISION</span>
              </p>
            </div>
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
        {showBar && !estimateVisible && (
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
