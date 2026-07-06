"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import Lenis from "lenis";
import { useForm, useWatch } from "react-hook-form";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Gem,
  MapPin,
  Sparkles,
  Trees,
  Upload,
  X,
} from "lucide-react";
import * as THREE from "three";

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

const navItems = ["Standard", "Services", "Portfolio", "Experience", "Quote"];

const heroImage = "/naks/wooded-estate-lighting.jpg";

const services = [
  {
    label: "Holiday Lighting",
    kicker: "Flagship seasonal design",
    title: "Rooflines, trees, and landscape edges composed from every angle.",
    copy: "The aerial installation shown here highlights the NAKS holiday lighting approach: clean roofline runs, balanced color, wrapped trees, defined walkways, design consultation, installation, maintenance, removal, and organized storage.",
    image: "/naks/drone-roofline-estate.jpg",
  },
  {
    label: "Window Care",
    kicker: "Window cleaning programs",
    title: "Clear windows, recurring care, and offers homeowners can understand quickly.",
    copy: "The campaign artwork reflects a practical NAKS promise: interior and exterior window cleaning, exterior-only maintenance, hard water removal, skylights, multi-story homes, storefronts, and scheduled glass care programs.",
    image: "/naks/window-cleaning-offer.jpg",
  },
  {
    label: "Window Tinting",
    kicker: "Privacy and comfort glass",
    title: "Window tinting and privacy glass, added under the same NAKS standard.",
    copy: "The brand card represents the full NAKS glass division: residential and commercial window tinting, privacy glass tinting, glare reduction, heat control, UV protection, decorative films, and discreet storefront or office privacy solutions.",
    image: "/naks/logo.jpg",
  },
  {
    label: "Exterior Cleaning",
    kicker: "Outdoor surface care",
    title: "Visible before-and-after cleaning for patios, walks, and exterior spaces.",
    copy: "This before-and-after image supports pressure washing, patio cleaning, walkway cleaning, porch cleaning, exterior surface care, gutter cleaning, downspout clearing, drainage checks, and recurring seasonal maintenance.",
    image: "/naks/exterior-cleaning-before-after.jpg",
  },
];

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

const steps = ["Consultation", "Custom Plan", "Professional Service", "Quality Inspection", "Ongoing Care"];
const cities = ["Tyler", "Longview", "Lindale", "Whitehouse", "Bullard", "Jacksonville"];

function AmbientCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 4;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(1.3, 4);
    const material = new THREE.MeshBasicMaterial({
      color: 0xc7a45d,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    let frame = 0;
    const animate = () => {
      mesh.rotation.x += 0.0016;
      mesh.rotation.y += 0.0022;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      mount.replaceChildren();
    };
  }, []);

  return <div ref={mountRef} className="pointer-events-none absolute inset-0 opacity-80" aria-hidden />;
}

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
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/45 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-14">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6">
          <a href="#" className="text-lg font-semibold tracking-[0.36em] text-warm">
            <Image
              src="/naks/logo.jpg"
              alt="NAKS Home Services"
              width={72}
              height={72}
              className="brand-mark"
              priority
            />
            <span className="sr-only">NAKS Property Services</span>
          </a>
          <div className="hidden items-center gap-7 text-sm text-stone-300 md:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item}`} className="transition hover:text-champagne">
                {item}
              </a>
            ))}
          </div>
          <a href="#Quote" className="hidden rounded-full border border-champagne/50 px-5 py-2 text-sm text-champagne transition hover:bg-champagne hover:text-black sm:inline-flex">
            Request Consultation
          </a>
        </nav>
      </header>

      <section ref={heroRef} className="relative min-h-screen overflow-hidden px-5 sm:px-8 lg:px-14">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity, backgroundImage: `url(${heroImage})` }}
          className="absolute inset-0 scale-105 bg-cover bg-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,4,0.96),rgba(5,5,4,0.58),rgba(5,5,4,0.18)),linear-gradient(0deg,rgba(5,5,4,1),rgba(5,5,4,0.1)_42%,rgba(5,5,4,0.78))]" />
        <AmbientCanvas />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end pb-20 pt-36">
          <p className="reveal-line eyebrow">Elevating Exceptional Properties</p>
          <h1 className="reveal-line mt-6 max-w-5xl text-5xl font-medium leading-[0.98] tracking-normal text-warm sm:text-7xl lg:text-8xl">
            Luxury Exterior Care, Designed to Be Remembered.
          </h1>
          <p className="reveal-line mt-7 max-w-2xl text-lg leading-8 text-stone-200 sm:text-xl">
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
        </div>
      </section>

      <section id="Standard" className="bg-matte px-5 py-24 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow">The NAKS Standard</p>
            <h2 className="mt-5 text-4xl font-medium text-warm sm:text-6xl">
              The difference is felt before the work begins.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Detail", "Every line, reflection, fixture, and finish is handled with exacting care."],
              ["Respect", "Crews arrive prepared, protect the property, and leave the setting composed."],
              ["Reliability", "Scheduling, communication, and maintenance are managed with concierge discipline."],
              ["Relationship", "NAKS is built for long-term exterior care, not one-off transactions."],
            ].map(([title, copy]) => (
              <motion.article whileHover={{ y: -6 }} key={title} className="lux-card">
                <Gem className="text-champagne" size={22} />
                <h3 className="mt-7 text-2xl font-medium text-warm">{title}</h3>
                <p className="mt-4 leading-7 text-stone-300">{copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="Services" className="bg-[#0d0d0b]">
        {services.map((service, index) => (
          <section key={service.label} className="service-panel">
            <div className={`mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center ${index % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.7 }}
              >
                <p className="eyebrow">{service.kicker}</p>
                <h2 className="mt-5 text-4xl font-medium text-warm sm:text-6xl">{service.title}</h2>
                <p className="mt-6 max-w-xl text-lg leading-8 text-stone-300">{service.copy}</p>
              </motion.div>
              <motion.div
                initial={{ clipPath: "inset(14% 0% 14% 0%)", opacity: 0.5 }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="image-frame"
                style={{ backgroundImage: `url(${service.image})` }}
              />
            </div>
          </section>
        ))}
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

      <section id="Experience" className="bg-[#0b0b0a] px-5 py-24 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">The Experience</p>
          <h2 className="mt-5 max-w-4xl text-4xl font-medium text-warm sm:text-6xl">
            A refined process for properties where details matter.
          </h2>
          <div className="mt-16 grid gap-4 lg:grid-cols-5">
            {steps.map((step, index) => (
              <motion.article
                key={step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="timeline-card"
              >
                <span>0{index + 1}</span>
                <h3>{step}</h3>
              </motion.article>
            ))}
          </div>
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

      <section className="bg-[#0d0d0b] px-5 py-24 sm:px-8 lg:px-14">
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
              <a key={item} href={`#${item}`} className="hover:text-champagne">
                {item}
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
