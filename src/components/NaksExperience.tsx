"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import Lenis from "lenis";
import { useForm, useWatch } from "react-hook-form";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Crown,
  Droplets,
  Handshake,
  MapPin,
  Play,
  ShieldCheck,
  Sparkles,
  Trees,
  Upload,
  X,
} from "lucide-react";

type PortfolioItem = {
  title: string;
  category: "Holiday" | "Glass" | "Tinting" | "Exterior" | "Estates";
  image: string;
};

type QuoteForm = {
  propertyType: string;
  services: string[];
  size: string;
  schedule: string;
  photos: FileList;
  name: string;
  email: string;
  phone: string;
  communication: string;
};

const navItems = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#Services" },
  { label: "Our Work", href: "#Portfolio" },
  { label: "Process", href: "#Experience" },
  { label: "Service Areas", href: "#Areas" },
  { label: "Contact", href: "#Quote" },
];

const heroImage = "/naks/wooded-estate-lighting.jpg";

const portfolio: PortfolioItem[] = [
  {
    title: "Wooded estate holiday lighting",
    category: "Holiday",
    image: "/naks/wooded-estate-lighting.jpg",
  },
  {
    title: "Aerial roofline and walkway lighting",
    category: "Estates",
    image: "/naks/drone-roofline-estate.jpg",
  },
  {
    title: "Modern farmhouse roofline",
    category: "Holiday",
    image: "/naks/modern-color-roofline.jpg",
  },
  {
    title: "Warm estate arrival",
    category: "Estates",
    image: "/naks/estate-warm-roofline.jpg",
  },
  {
    title: "Tree wrap garden display",
    category: "Holiday",
    image: "/naks/tree-wrap-display.jpg",
  },
  {
    title: "Patio and walkway cleaning results",
    category: "Exterior",
    image: "/naks/exterior-cleaning-before-after.jpg",
  },
  {
    title: "Window cleaning giveaway campaign",
    category: "Glass",
    image: "/naks/window-cleaning-offer.jpg",
  },
  {
    title: "NAKS brand card and contact details",
    category: "Tinting",
    image: "/naks/brand-card.jpg",
  },
];

const trustItems = [
  { label: "White-glove service", Icon: Crown },
  { label: "Fully insured", Icon: ShieldCheck },
  { label: "Attention to every detail", Icon: BadgeCheck },
  { label: "Year-round care", Icon: ClipboardCheck },
  { label: "Trusted by East Texas", Icon: Handshake },
];

const processSteps = [
  ["Consultation", "We learn your vision and evaluate the property."],
  ["Custom Design", "A tailored plan is built around the home, season, and scope."],
  ["Professional Installation", "Crews install with precision, care, and clean lines."],
  ["Maintenance", "We keep displays and scheduled services looking right."],
  ["Removal", "Holiday installs are removed safely and efficiently."],
  ["Storage", "Lighting is organized for the next season."],
];

const serviceTiles = [
  {
    label: "Window Care",
    title: "Clear glass inside and out.",
    image: "/naks/window-cleaning-offer.jpg",
  },
  {
    label: "Gutter Care",
    title: "Protect drainage. Preserve the property.",
    image: "/naks/exterior-cleaning-before-after.jpg",
  },
  {
    label: "Tinting",
    title: "Privacy glass and comfort films.",
    image: "/naks/brand-card.jpg",
  },
];

const cities = ["Tyler", "Longview", "Lindale", "Whitehouse", "Bullard", "Jacksonville"];

function ConciergeQuote() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, control } = useForm<QuoteForm>({
    defaultValues: {
      services: [],
      propertyType: "Luxury residence",
      communication: "Phone",
    },
  });

  const selectedServices = useWatch({ control, name: "services" }) ?? [];
  const onSubmit = () => setSubmitted(true);

  return (
    <section id="Quote" className="relative overflow-hidden bg-[#0b0b0a] px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div className="sticky top-24 hidden lg:block">
          <p className="eyebrow">Concierge Quote Experience</p>
          <h2 className="mt-5 max-w-xl text-4xl font-medium text-warm sm:text-5xl">
            The first consultation should already feel considered.
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-stone-300">
            A guided intake for property type, service scope, preferred timing, imagery, and communication style.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="quote-panel">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="grid min-h-[430px] place-items-center text-center"
              >
                <div>
                  <div className="mx-auto grid size-16 place-items-center rounded-full border border-champagne/50 bg-champagne/10 text-champagne">
                    <Check size={28} />
                  </div>
                  <h3 className="mt-8 text-3xl font-medium text-warm">Consultation Request Received</h3>
                  <p className="mx-auto mt-4 max-w-md text-stone-300">
                    NAKS will review the property details and respond with a refined next step.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35 }}
              >
                <div className="mb-8 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-champagne">Step {step + 1} of 4</p>
                    <h3 className="mt-2 text-2xl font-medium text-warm">
                      {["Property", "Services", "Schedule", "Contact"][step]}
                    </h3>
                  </div>
                  <div className="flex gap-2">
                    {[0, 1, 2, 3].map((item) => (
                      <span
                        key={item}
                        className={`h-1.5 w-8 rounded-full ${item <= step ? "bg-champagne" : "bg-white/15"}`}
                      />
                    ))}
                  </div>
                </div>

                {step === 0 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {["Luxury residence", "Estate", "Commercial", "HOA or municipal"].map((type) => (
                      <label key={type} className="choice-card">
                        <input className="sr-only" type="radio" value={type} {...register("propertyType")} />
                        <span>{type}</span>
                      </label>
                    ))}
                    <label className="field sm:col-span-2">
                      Approximate property size
                      <input placeholder="Square footage, stories, frontage, or notes" {...register("size")} />
                    </label>
                  </div>
                )}

                {step === 1 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      "Holiday Lighting",
                      "Window Care",
                      "Window Tinting",
                      "Privacy Glass Tinting",
                      "Gutter Care",
                      "Commercial Program",
                    ].map((service) => (
                      <label key={service} className="choice-card">
                        <input className="sr-only" type="checkbox" value={service} {...register("services")} />
                        <span>{service}</span>
                      </label>
                    ))}
                    <p className="sm:col-span-2 text-sm text-stone-400">
                      {selectedServices.length ? selectedServices.join(" + ") : "Select every service that should be considered."}
                    </p>
                  </div>
                )}

                {step === 2 && (
                  <div className="grid gap-5">
                    <label className="field">
                      Preferred schedule
                      <select {...register("schedule")}>
                        <option>As soon as available</option>
                        <option>Within 2 weeks</option>
                        <option>This season</option>
                        <option>Recurring maintenance</option>
                      </select>
                    </label>
                    <label className="upload-field">
                      <Upload size={20} />
                      <span>Upload property photos</span>
                      <input type="file" multiple accept="image/*" {...register("photos")} />
                    </label>
                  </div>
                )}

                {step === 3 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="field">
                      Name
                      <input required placeholder="Full name" {...register("name", { required: true })} />
                    </label>
                    <label className="field">
                      Email
                      <input required type="email" placeholder="you@example.com" {...register("email", { required: true })} />
                    </label>
                    <label className="field">
                      Phone
                      <input required type="tel" placeholder="(903) 000-0000" {...register("phone", { required: true })} />
                    </label>
                    <label className="field">
                      Preferred communication
                      <select {...register("communication")}>
                        <option>Phone</option>
                        <option>Text</option>
                        <option>Email</option>
                      </select>
                    </label>
                  </div>
                )}

                <div className="mt-10 flex justify-between gap-4">
                  <button type="button" className="icon-button" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>
                    <ChevronLeft size={18} />
                  </button>
                  {step < 3 ? (
                    <button type="button" className="gold-button" onClick={() => setStep(step + 1)}>
                      Continue <ArrowRight size={18} />
                    </button>
                  ) : (
                    <button type="submit" className="gold-button">
                      Request Consultation <ArrowRight size={18} />
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  );
}

export default function NaksExperience() {
  const [filter, setFilter] = useState<PortfolioItem["category"] | "All">("All");
  const [activeImage, setActiveImage] = useState<PortfolioItem | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  const visiblePortfolio = useMemo(
    () => (filter === "All" ? portfolio : portfolio.filter((item) => item.category === filter)),
    [filter],
  );

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    gsap.fromTo(
      ".reveal-line",
      { y: 32, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.25 },
    );
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-matte text-warm">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-champagne/15 bg-black/35 px-5 py-5 backdrop-blur-xl sm:px-8 lg:px-14">
        <nav className="mx-auto flex max-w-[92rem] items-center justify-between gap-6">
          <a href="#" className="brand-lockup">
            <Image
              src="/naks/logo-wordmark.jpg"
              alt="NAKS Home Services"
              width={144}
              height={134}
              className="brand-mark"
              priority
            />
            <span aria-hidden>
              <strong>NAKS</strong>
              <small>Property Services</small>
            </span>
          </a>
          <div className="hidden items-center gap-8 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-stone-200 lg:flex">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="nav-link transition hover:text-champagne">
                {item.label}
              </a>
            ))}
          </div>
          <a href="#Quote" className="hidden border border-champagne/70 px-6 py-3 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-champagne transition hover:bg-champagne hover:text-black sm:inline-flex">
            Request Consultation
          </a>
        </nav>
      </header>

      <section ref={heroRef} className="relative min-h-screen overflow-hidden px-5 sm:px-8 lg:px-14">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity, backgroundImage: `url(${heroImage})` }}
          className="absolute inset-0 scale-105 bg-cover bg-center lg:bg-[center_42%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,4,0.95),rgba(5,5,4,0.58)_42%,rgba(5,5,4,0.12)),linear-gradient(0deg,rgba(5,5,4,0.98),rgba(5,5,4,0.12)_48%,rgba(5,5,4,0.78))]" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-[92rem] flex-col justify-center pb-20 pt-36">
          <p className="reveal-line eyebrow">Luxury Exterior Care</p>
          <h1 className="reveal-line hero-title mt-6 max-w-5xl text-6xl font-medium uppercase leading-[0.86] text-warm sm:text-8xl lg:text-[8.8rem]">
            Designed to Be <span>Remembered.</span>
          </h1>
          <p className="reveal-line mt-8 max-w-xl text-base leading-8 text-stone-100 sm:text-lg">
            From roofline holiday lighting and tree wraps to window cleaning, pressure washing, gutter care, and privacy glass tinting, NAKS helps East Texas properties look cared for year-round.
          </p>
          <div className="reveal-line mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#Quote" className="gold-button">
              Request Consultation <ArrowRight size={18} />
            </a>
            <a href="#Portfolio" className="quiet-button">
              Explore Our Work
            </a>
          </div>
          <div className="absolute bottom-8 right-0 hidden items-center gap-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-stone-200 lg:flex">
            <span className="grid size-14 place-items-center rounded-full border border-champagne/70 text-champagne">
              <Play size={18} fill="currentColor" />
            </span>
            Play Reel
          </div>
        </div>
      </section>

      <section id="Standard" className="border-y border-champagne/18 bg-[#080806] px-5 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-[92rem] gap-0 sm:grid-cols-2 lg:grid-cols-5">
          {trustItems.map(({ label, Icon }) => (
            <div key={label} className="trust-item">
              <Icon size={28} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="Experience" className="process-band px-5 py-24 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[92rem] text-center">
          <p className="eyebrow">The NAKS Experience</p>
          <h2 className="section-title mx-auto mt-4 max-w-4xl text-4xl uppercase leading-tight text-warm sm:text-6xl">
            A refined process for exceptional properties.
          </h2>
          <div className="process-line mt-16 grid gap-7 md:grid-cols-3 xl:grid-cols-6">
            {processSteps.map(([step, copy], index) => (
              <motion.article
                key={step}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="process-step"
              >
                <span>0{index + 1}</span>
                <Award size={26} />
                <h3>{step}</h3>
                <p>{copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="Services" className="bg-matte">
        <div className="grid min-h-[44rem] border-y border-champagne/15 lg:grid-cols-[1.28fr_0.92fr]">
          <div className="feature-media" style={{ backgroundImage: "url(/naks/modern-roofline-close.jpg)" }}>
            <button className="feature-play" aria-label="Play holiday lighting reel">
              <Play size={30} fill="currentColor" />
            </button>
            <p>Custom designed. Professionally installed.</p>
          </div>
          <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:px-16">
            <p className="eyebrow">Holiday Lighting</p>
            <h2 className="section-title mt-5 max-w-xl text-5xl uppercase leading-none text-warm sm:text-6xl">
              Not just lights. A masterpiece.
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-stone-300">
              Every home tells a story. NAKS designs rooflines, tree wraps, landscape accents, and seasonal displays that create wonder, pride, and unforgettable first impressions.
            </p>
            <a href="#Quote" className="gold-button mt-9 w-fit">
              Explore Holiday Lighting
            </a>
          </div>
        </div>

        <div className="grid border-b border-champagne/15 px-5 py-5 sm:px-8 lg:grid-cols-3 lg:px-14">
          {serviceTiles.map((tile) => (
            <article key={tile.label} className="service-tile" style={{ backgroundImage: `url(${tile.image})` }}>
              <div>
                <p className="eyebrow">{tile.label}</p>
                <h3>{tile.title}</h3>
                <a href="#Quote">Learn More <ArrowRight size={15} /></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-matte px-5 py-20 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">Complete Exterior Services</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Holiday lighting design",
              "Interior and exterior window care",
              "Window tinting",
              "Privacy glass tinting",
              "Gutter cleaning and downspout clearing",
              "Pressure washing",
              "Outdoor surface cleaning",
              "Seasonal maintenance programs",
            ].map((item) => (
              <div key={item} className="capability-row">
                <Droplets size={17} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="Portfolio" className="bg-matte px-5 py-24 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2 className="mt-5 max-w-3xl text-4xl font-medium text-warm sm:text-6xl">
                Real lighting installs, cleaning results, and NAKS campaign work.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["All", "Holiday", "Glass", "Tinting", "Exterior", "Estates"] as const).map((item) => (
                <button key={item} onClick={() => setFilter(item)} className={`filter-pill ${filter === item ? "is-active" : ""}`}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
            <AnimatePresence>
              {visiblePortfolio.map((item, index) => (
                <motion.button
                  layout
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setActiveImage(item)}
                  className={`gallery-item ${index % 3 === 1 ? "h-[500px]" : "h-[380px]"}`}
                  style={{ backgroundImage: `url(${item.image})` }}
                >
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-matte px-5 py-24 sm:px-8 lg:px-14">
        <div className="absolute inset-y-12 right-0 w-1/2 bg-[url('/naks/brand-card.jpg')] bg-cover bg-center opacity-25" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">Commercial Division</p>
            <h2 className="mt-5 text-4xl font-medium text-warm sm:text-6xl">
              A local service brand built for homes, businesses, and communities.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-300">
              The NAKS card shown here carries the clearest customer actions: call, text, or visit the site. Behind that are reliable crews for office buildings, retail centers, churches, HOAs, medical facilities, municipal properties, privacy glass projects, exterior cleaning, and seasonal lighting programs.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Retail Centers", "Churches", "HOAs", "Medical Facilities", "Industrial Campuses", "Municipal Properties"].map((item) => (
              <div key={item} className="commercial-row">
                <Building2 size={18} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="Areas" className="bg-[#0d0d0b] px-5 py-24 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow">Service Areas</p>
            <h2 className="mt-5 text-4xl font-medium text-warm sm:text-6xl">
              East Texas coverage with a concierge response model.
            </h2>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {cities.map((city) => (
                <div key={city} className="city-row">
                  <MapPin size={17} />
                  {city}
                  <span>Priority routing</span>
                </div>
              ))}
            </div>
          </div>
          <div className="map-panel">
            <div className="map-ring" />
            <Trees className="text-emerald-soft" size={46} />
            <span>East Texas</span>
          </div>
        </div>
      </section>

      <section className="bg-matte px-5 py-24 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {[
            ["The roofline looked intentional from the street.", "Clean runs, balanced color, and wrapped trees gave the home a finished holiday look."],
            ["The offer was easy to understand.", "Window cleaning, exterior-only visits, and recurring care are presented clearly instead of buried in fine print."],
            ["The before-and-after speaks for itself.", "Patios, walkways, porches, and exterior areas look refreshed without making the process complicated."],
          ].map(([quote, detail]) => (
            <article key={quote} className="testimonial-card">
              <Sparkles className="text-champagne" size={21} />
              <h3>{quote}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <ConciergeQuote />

      <footer className="bg-black px-5 py-16 sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.42em] text-champagne">NAKS Property Services</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-medium text-warm sm:text-6xl">
              Elevating Exceptional Properties.
            </h2>
          </div>
          <div className="flex flex-wrap gap-5 text-sm text-stone-300">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-champagne">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-black/90 p-5 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button className="absolute right-5 top-5 icon-button" onClick={() => setActiveImage(null)}>
              <X size={20} />
            </button>
            <button
              className="absolute left-5 top-1/2 hidden -translate-y-1/2 md:grid icon-button"
              onClick={() => {
                const index = portfolio.findIndex((item) => item.title === activeImage.title);
                setActiveImage(portfolio[(index - 1 + portfolio.length) % portfolio.length]);
              }}
            >
              <ChevronLeft size={20} />
            </button>
            <div className="w-full max-w-5xl">
              <div className="h-[72vh] bg-cover bg-center" style={{ backgroundImage: `url(${activeImage.image})` }} />
              <div className="mt-5 flex items-center justify-between gap-5 text-warm">
                <div>
                  <p className="eyebrow">{activeImage.category}</p>
                  <h3 className="mt-2 text-2xl font-medium">{activeImage.title}</h3>
                </div>
                <button
                  className="icon-button"
                  onClick={() => {
                    const index = portfolio.findIndex((item) => item.title === activeImage.title);
                    setActiveImage(portfolio[(index + 1) % portfolio.length]);
                  }}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
