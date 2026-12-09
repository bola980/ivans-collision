"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Car,
  CarFront,
  Check,
  CircleCheck,
  ChevronRight,
  ImagePlus,
  Phone,
  RotateCcw,
  ShieldCheck,
  Truck,
  Wallet,
  X,
  Zap,
} from "lucide-react";

const VEHICLE_TYPES = [
  { id: "Sedan", label: "Sedan", icon: Car },
  { id: "SUV", label: "SUV", icon: CarFront },
  { id: "Truck", label: "Truck", icon: Truck },
  { id: "Coupe", label: "Coupe", icon: Zap },
] as const;

const DAMAGE_ZONES = [
  "Front Bumper",
  "Rear Bumper",
  "Door / Side Panel",
  "Fender / Quarter Panel",
  "Hood / Roof",
  "Paint / Scratch Only",
] as const;

const CLAIM_TYPES = [
  {
    id: "Insurance Claim",
    label: "Insurance Claim",
    desc: "We work directly with your carrier",
    icon: ShieldCheck,
  },
  {
    id: "Out-of-Pocket",
    label: "Out-of-Pocket",
    desc: "You pay out of pocket.",
    icon: Wallet,
  },
] as const;

type VehicleType = (typeof VEHICLE_TYPES)[number]["id"];
type ClaimType = (typeof CLAIM_TYPES)[number]["id"];

type PhotoItem = { url: string; name: string };

const STEPS = [
  { n: 1, label: "Vehicle" },
  { n: 2, label: "Claim & Photos" },
  { n: 3, label: "Contact" },
];

const PHONE_TEL = "tel:+15082512302";
const PHONE_DISPLAY = "(508) 251-2302";
const MAX_PHOTOS = 6;

function isValidPhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  return digits.length === 10 || (digits.length === 11 && digits.startsWith("1"));
}

const stepMotion = {
  initial: { opacity: 0, x: 28 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -28 },
  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
};

export default function EstimateWizard() {
  const [step, setStep] = useState<1 | 2 | 3 | "done">(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [vehicle, setVehicle] = useState<VehicleType | null>(null);
  const [zones, setZones] = useState<string[]>([]);
  const [claim, setClaim] = useState<ClaimType>("Insurance Claim");
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [touched, setTouched] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Revoke object URLs on unmount so we never leak them.
  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const step1Valid = vehicle !== null && zones.length > 0;
  const step3Valid = name.trim().length > 0 && isValidPhone(phone);

  function toggleZone(zone: string) {
    setZones((prev) =>
      prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone],
    );
  }

  function onFiles(files: FileList | null) {
    if (!files) return;
    const next: PhotoItem[] = [];
    for (const file of Array.from(files)) {
      if (photos.length + next.length >= MAX_PHOTOS) break;
      if (!file.type.startsWith("image/")) continue;
      next.push({ url: URL.createObjectURL(file), name: file.name });
    }
    if (next.length > 0) setPhotos((prev) => [...prev, ...next]);
    if (fileRef.current) fileRef.current.value = "";
  }

  function removePhoto(url: string) {
    setPhotos((prev) => prev.filter((p) => p.url !== url));
    URL.revokeObjectURL(url);
  }

  function goTo(next: 1 | 2 | 3) {
    setDirection(next > (step as number) ? 1 : -1);
    setStep(next);
  }

  function reset() {
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]);
    setVehicle(null);
    setZones([]);
    setClaim("Insurance Claim");
    setName("");
    setPhone("");
    setNotes("");
    setTouched(false);
    setDirection(1);
    setStep(1);
  }

  function handleSend() {
    setTouched(true);
    if (!step3Valid) return;
    setStep("done");
  }

  return (
    <div className="rounded-[20px] border border-line bg-carbon shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)] overflow-hidden">
      {/* Progress header */}
      <div className="border-b border-line bg-carbon-2/60 px-5 pt-5 pb-4 sm:px-6">
        <div className="flex items-center justify-between">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-steel">
            Photo Damage Estimate
          </p>
          <span className="rounded-full bg-crimson/15 px-2.5 py-1 text-[11px] font-semibold text-red-300">
            {step === "done" ? "Request sent" : `Step ${step} of 3`}
          </span>
        </div>

        {/* Stepper */}
        <div className="mt-4 flex items-start">
          {STEPS.map((s, i) => {
            const done = step === "done" || (typeof step === "number" && step > s.n);
            const active = step === s.n;
            return (
              <div key={s.n} className="flex flex-1 items-start last:flex-none">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold transition-colors ${
                      done
                        ? "border-crimson bg-crimson text-white"
                        : active
                          ? "border-crimson bg-crimson text-white"
                          : "border-white/15 bg-obsidian text-steel-dim"
                    }`}
                    aria-current={active ? "step" : undefined}
                  >
                    {done ? <Check className="h-4 w-4" strokeWidth={3} /> : s.n}
                  </div>
                  <span
                    className={`mt-1.5 whitespace-nowrap text-[11px] font-medium ${
                      active || done ? "text-pure" : "text-steel-dim"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`mx-2 mt-[17px] h-px flex-1 transition-colors ${
                      done ? "bg-crimson" : "bg-white/10"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-5 py-6 sm:px-6">
        <AnimatePresence mode="wait" custom={direction}>
          {step === 1 && (
            <motion.div
              key="step1"
              {...stepMotion}
              transition={{ ...stepMotion.transition, duration: 0.3 }}
            >
              <h3 className="font-display text-xl font-bold text-pure">
                What are we fixing?
              </h3>
              <p className="mt-1 text-sm text-steel">
                Tap your vehicle type, then tap every damaged area.
              </p>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-steel-dim">
                Vehicle type
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {VEHICLE_TYPES.map((v) => {
                  const Icon = v.icon;
                  const selected = vehicle === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVehicle(v.id)}
                      aria-pressed={selected}
                      className={`flex items-center gap-3 rounded-xl border px-3.5 py-3.5 text-left transition-all ${
                        selected
                          ? "border-crimson bg-crimson/10 text-pure shadow-[0_0_0_1px_#dc2626]"
                          : "border-line bg-obsidian text-steel hover:border-white/25 hover:text-pure"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          selected ? "bg-crimson text-white" : "bg-white/5 text-steel"
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span className="text-sm font-semibold">{v.label}</span>
                      {selected && (
                        <Check className="ml-auto h-4 w-4 text-crimson" strokeWidth={3} />
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-steel-dim">
                Damage zones <span className="normal-case tracking-normal text-steel">(tap all that apply)</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {DAMAGE_ZONES.map((z) => {
                  const selected = zones.includes(z);
                  return (
                    <button
                      key={z}
                      type="button"
                      onClick={() => toggleZone(z)}
                      aria-pressed={selected}
                      className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-all ${
                        selected
                          ? "border-crimson bg-crimson/15 text-pure shadow-[0_0_0_1px_#dc2626]"
                          : "border-line bg-obsidian text-steel hover:border-white/25 hover:text-pure"
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5 text-crimson" strokeWidth={3} />}
                      {z}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => step1Valid && goTo(2)}
                  disabled={!step1Valid}
                  className="group flex items-center gap-2 rounded-full bg-crimson px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.7)] transition-all hover:bg-crimson-deep disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                >
                  Continue
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
              {!step1Valid && (
                <p className="mt-3 text-right text-xs text-steel-dim">
                  Select a vehicle type and at least one damage zone to continue.
                </p>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              {...stepMotion}
              transition={{ ...stepMotion.transition, duration: 0.3 }}
            >
              <h3 className="font-display text-xl font-bold text-pure">
                Claim &amp; photos
              </h3>
              <p className="mt-1 text-sm text-steel">
                How are you paying? Add photos of the damage if you can.
              </p>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-steel-dim">
                Payment
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {CLAIM_TYPES.map((c) => {
                  const Icon = c.icon;
                  const selected = claim === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setClaim(c.id)}
                      aria-pressed={selected}
                      className={`rounded-xl border px-3.5 py-3.5 text-left transition-all ${
                        selected
                          ? "border-crimson bg-crimson/10 shadow-[0_0_0_1px_#dc2626]"
                          : "border-line bg-obsidian hover:border-white/25"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                          selected ? "bg-crimson text-white" : "bg-white/5 text-steel"
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span className="mt-2.5 block text-sm font-semibold text-pure">
                        {c.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-steel">
                        {c.desc}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-steel-dim">
                Damage photos <span className="normal-case tracking-normal text-steel">(optional)</span>
              </p>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => onFiles(e.target.files)}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="mt-2.5 flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/15 bg-obsidian px-4 py-6 text-center transition-colors hover:border-crimson/60 hover:bg-crimson/5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-steel">
                  <ImagePlus className="h-5 w-5" />
                </span>
                <span className="mt-2.5 text-sm font-semibold text-pure">
                  Tap to add photos
                </span>
                <span className="mt-0.5 text-xs text-steel-dim">
                  JPG or PNG · up to {MAX_PHOTOS} photos · {photos.length} added
                </span>
              </button>

              {photos.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {photos.map((p) => (
                    <div key={p.url} className="group relative aspect-square overflow-hidden rounded-lg border border-line bg-obsidian">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.url}
                        alt={p.name}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(p.url)}
                        aria-label={`Remove ${p.name}`}
                        className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur transition-colors hover:bg-crimson"
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={3} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-7 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  className="flex items-center gap-1.5 rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-steel transition-colors hover:border-white/25 hover:text-pure"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => goTo(3)}
                  className="group flex items-center gap-2 rounded-full bg-crimson px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.7)] transition-all hover:bg-crimson-deep"
                >
                  Continue
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              {...stepMotion}
              transition={{ ...stepMotion.transition, duration: 0.3 }}
            >
              <h3 className="font-display text-xl font-bold text-pure">
                Where do we send it?
              </h3>
              <p className="mt-1 text-sm text-steel">
                We will call you back with your estimate, usually within the hour.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="wz-name" className="text-[11px] font-bold uppercase tracking-[0.18em] text-steel-dim">
                    Your name
                  </label>
                  <input
                    id="wz-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    autoComplete="name"
                    className="mt-2 w-full rounded-xl border border-line bg-obsidian px-4 py-3.5 text-base text-pure placeholder:text-steel-dim outline-none transition-colors focus:border-crimson focus:ring-1 focus:ring-crimson"
                  />
                  {touched && name.trim().length === 0 && (
                    <p className="mt-1.5 text-xs text-red-400">Please enter your name.</p>
                  )}
                </div>
                <div>
                  <label htmlFor="wz-phone" className="text-[11px] font-bold uppercase tracking-[0.18em] text-steel-dim">
                    Phone number
                  </label>
                  <input
                    id="wz-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(508) 555-0123"
                    autoComplete="tel"
                    inputMode="tel"
                    className="mt-2 w-full rounded-xl border border-line bg-obsidian px-4 py-3.5 text-base text-pure placeholder:text-steel-dim outline-none transition-colors focus:border-crimson focus:ring-1 focus:ring-crimson"
                  />
                  {touched && phone.length > 0 && !isValidPhone(phone) && (
                    <p className="mt-1.5 text-xs text-red-400">
                      Enter a valid 10-digit phone number.
                    </p>
                  )}
                  {touched && phone.length === 0 && (
                    <p className="mt-1.5 text-xs text-red-400">Please enter your phone number.</p>
                  )}
                </div>
                <div>
                  <label htmlFor="wz-notes" className="text-[11px] font-bold uppercase tracking-[0.18em] text-steel-dim">
                    Notes <span className="normal-case tracking-normal text-steel">(optional)</span>
                  </label>
                  <textarea
                    id="wz-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Anything else we should know? Towing needed? Preferred time?"
                    rows={3}
                    className="mt-2 w-full resize-none rounded-xl border border-line bg-obsidian px-4 py-3.5 text-base text-pure placeholder:text-steel-dim outline-none transition-colors focus:border-crimson focus:ring-1 focus:ring-crimson"
                  />
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goTo(2)}
                  className="flex items-center gap-1.5 rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-steel transition-colors hover:border-white/25 hover:text-pure"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={handleSend}
                  className="flex items-center gap-2 rounded-full bg-crimson px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.7)] transition-all hover:bg-crimson-deep"
                >
                  Send Estimate Request
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-center text-xs text-steel-dim">
                Your photos stay on your phone until you send them. We only use your number to call about the estimate.
              </p>
            </motion.div>
          )}

          {step === "done" && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-crimson/15 text-crimson"
              >
                <CircleCheck className="h-8 w-8" strokeWidth={2} />
              </motion.div>
              <h3 className="mt-4 font-display text-2xl font-bold text-pure">
                Estimate request received
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-steel">
                Thanks, {name.trim().split(" ")[0]}. Ivan&apos;s team will call you at{" "}
                <span className="font-semibold text-pure">{phone}</span> with your
                estimate, usually within the hour during shop hours.
              </p>

              <div className="mt-6 overflow-hidden rounded-xl border border-line bg-obsidian text-left">
                {[
                  ["Vehicle", vehicle ?? "Not set"],
                  ["Damage zones", zones.join(", ")],
                  ["Payment", claim],
                  ["Photos", photos.length > 0 ? `${photos.length} photo${photos.length > 1 ? "s" : ""} attached` : "None attached"],
                  ["Name", name.trim()],
                  ["Phone", phone],
                  ...(notes.trim() ? [["Notes", notes.trim()]] as [string, string][] : []),
                ].map(([label, value], i) => (
                  <div
                    key={label}
                    className={`flex items-start justify-between gap-4 px-4 py-3 text-sm ${
                      i > 0 ? "border-t border-line" : ""
                    }`}
                  >
                    <span className="shrink-0 text-steel-dim">{label}</span>
                    <span className="text-right font-medium text-pure">{value}</span>
                  </div>
                ))}
              </div>

              <a
                href={PHONE_TEL}
                className="mt-6 flex items-center justify-center gap-2 rounded-full bg-crimson px-6 py-4 text-base font-bold text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.7)] transition-colors hover:bg-crimson-deep"
              >
                <Phone className="h-5 w-5" />
                Call Ivan&apos;s Now: {PHONE_DISPLAY}
              </a>
              <p className="mt-2 text-xs text-steel-dim">
                Urgent towing? Call now. We coordinate door-to-shop towing.
              </p>

              <button
                type="button"
                onClick={reset}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-steel transition-colors hover:text-pure"
              >
                <RotateCcw className="h-4 w-4" /> Start a new estimate
              </button>
              <span className="mt-4 flex items-center justify-center gap-1.5 text-xs text-steel-dim">
                <Camera className="h-3.5 w-3.5" /> Your photos were previewed locally only. Nothing was uploaded to a server.
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
