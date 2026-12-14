import React, { useState, useRef } from 'react';
import {
  motion,
  MotionConfig,
  useScroll,
  useTransform,
  AnimatePresence,
} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { SpecModal } from './components/SpecModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { LuminaireIllustration } from './components/LuminaireIllustration';
import {
  CHANDELIER_COLLECTION,
  LIGHTING_SCENES,
  ELECTRICAL_CAPABILITIES,
  ATELIER_STAGES,
  MATERIAL_LIBRARY,
  SIGNATURE_PROJECTS,
  TECHNICAL_SPECS,
  FAQ_ITEMS,
  ChandelierPiece,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  HERO_CHANDELIER_IMAGE,
  SMART_ELECTRICAL_IMAGE,
  ATELIER_CRAFT_IMAGE,
} from './data/lightingData';

const CATEGORIES = [
  'All Pieces',
  'Grand Foyers',
  'Dining Pendants',
  'Wall Sconces',
  'Bespoke Rings',
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All Pieces');
  const [selectedPiece, setSelectedPiece] = useState<ChandelierPiece | null>(null);
  const [activeSceneId, setActiveSceneId] = useState<string>(LIGHTING_SCENES[1].id);
  const [activeFaqId, setActiveFaqId] = useState<string>(FAQ_ITEMS[0].id);

  // Consultation form state
  const [formState, setFormState] = useState({
    fullName: '',
    phone: '',
    email: '',
    projectScope: 'Residential Chandelier & Wiring',
    ceilingHeight: 'Double Height (4.5m – 7m)',
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.75], [1, 0.25]);

  const filteredPieces =
    activeCategory === 'All Pieces'
      ? CHANDELIER_COLLECTION
      : CHANDELIER_COLLECTION.filter((item) => item.category === activeCategory);

  const activeScene =
    LIGHTING_SCENES.find((s) => s.id === activeSceneId) || LIGHTING_SCENES[1];

  const activeFaq = FAQ_ITEMS.find((f) => f.id === activeFaqId) || FAQ_ITEMS[0];

  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim() || !formState.phone.trim()) {
      setFormError('Please provide your name and phone number so our engineer can contact you.');
      setFormSubmitted(false);
      return;
    }
    if (formState.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      setFormError('Please enter a valid email address.');
      setFormSubmitted(false);
      return;
    }
    setFormError(null);
    setFormSubmitted(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F6F1] text-[#1C1A17] overflow-x-clip">
        {/* Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: pageProgress }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#C9A76E] origin-left z-50 pointer-events-none"
        />

        <Navbar />

        <main>
          {/* ================================================================
              SECTION 1: HERO SHOWCASE (Text Directly On Top of Hero Image)
          ================================================================ */}
          <section
            id="hero"
            ref={heroRef}
            className="relative min-h-[680px] h-screen max-h-[960px] flex items-end md:items-center overflow-hidden bg-[#121110]"
          >
            {/* Parallax Hero Image */}
            <motion.div
              style={{ y: heroImageY }}
              className="absolute inset-0 w-full h-[115%] -top-[5%] pointer-events-none"
            >
              <img
                src={HERO_CHANDELIER_IMAGE}
                alt="Cascading crystal and brushed champagne brass chandelier in a double-height architectural residence"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>

            {/* Measured Contrast Scrim for Guaranteed WCAG AA Legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#121110]/90 via-[#121110]/60 to-[#121110]/20 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#121110]/90 via-transparent to-[#121110]/45 pointer-events-none"
            />

            {/* Hero Foreground Copy Placed Directly Over Image */}
            <motion.div
              style={{ opacity: heroContentOpacity }}
              className="relative z-10 max-w-[1320px] w-full mx-auto px-6 md:px-10 pt-28 pb-24 md:py-0"
            >
              <div className="max-w-2xl">
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: EASE_LUXURY }}
                  className="text-xs md:text-sm tracking-[0.18em] uppercase text-[#C9A76E] mb-4"
                >
                  Architectural Lighting &amp; Electrical Atelier
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.08, ease: EASE_LUXURY }}
                  className="font-display text-[clamp(2.65rem,5.2vw,4.75rem)] leading-[1.04] font-medium text-[#F8F6F1] tracking-tight [text-wrap:balance]"
                >
                  Sculptural light, engineered for quiet architecture.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.16, ease: EASE_LUXURY }}
                  className="mt-6 text-base md:text-lg leading-relaxed text-[#F8F6F1]/82 max-w-xl"
                >
                  Sky City Luxury Light designs hand-assembled Bohemian crystal chandeliers, honed alabaster luminaires, and surge-hardened DALI-2 electrical infrastructures for landmark residences and hospitality spaces.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.24, ease: EASE_LUXURY }}
                  className="mt-9 flex flex-wrap items-center gap-6"
                >
                  <a
                    href="#collections"
                    className="inline-flex items-center justify-center gap-3 min-w-[216px] px-7 py-4 bg-[#C9A76E] hover:bg-[#D8BA85] text-[#121110] text-xs font-semibold tracking-wider uppercase transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Explore Collections</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#electrical"
                    className="inline-flex items-center gap-2 py-2 text-sm text-[#F8F6F1]/90 hover:text-[#C9A76E] border-b border-[#F8F6F1]/30 hover:border-[#C9A76E] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Electrical Engineering</span>
                  </a>
                </motion.div>
              </div>
            </motion.div>

            {/* Bottom Architectural Specification Strip Inside Hero */}
            <div className="absolute bottom-0 inset-x-0 z-10 border-t border-[#F8F6F1]/12 bg-[#121110]/55 backdrop-blur-sm">
              <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-[#F8F6F1]/80">
                <div className="flex items-center justify-between lg:justify-start lg:gap-3">
                  <span className="text-[#C9A76E] tabular-nums">97 CRI</span>
                  <span>Optical Color Fidelity</span>
                </div>
                <div className="flex items-center justify-between lg:justify-start lg:gap-3">
                  <span className="text-[#C9A76E] tabular-nums">14 m</span>
                  <span>Custom Drop Span</span>
                </div>
                <div className="flex items-center justify-between lg:justify-start lg:gap-3">
                  <span className="text-[#C9A76E] tabular-nums">6 kV SPD</span>
                  <span>Surge-Hardened Drivers</span>
                </div>
                <div className="flex items-center justify-between lg:justify-start lg:gap-3">
                  <span className="text-[#C9A76E] tabular-nums">5 Years</span>
                  <span>Structural &amp; Driver Warranty</span>
                </div>
              </div>
            </div>
          </section>

          {/* ================================================================
              SECTION 2: CURATED CHANDELIER COLLECTIONS
          ================================================================ */}
          <section id="collections" className="py-24 md:py-32 bg-[#F8F6F1]">
            <div className="max-w-[1320px] mx-auto px-6 md:px-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: EASE_LUXURY }}
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#1C1A17]/12"
              >
                <div className="max-w-xl">
                  <p className="text-xs tracking-[0.16em] uppercase text-[#8C6D3F] mb-3">
                    01 · Curated Luminaires
                  </p>
                  <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1C1A17] leading-[1.1] [text-wrap:balance]">
                    Signature Chandeliers &amp; Architectural Lighting
                  </h2>
                </div>
                <p className="text-sm md:text-base text-[#4A443E] max-w-md leading-relaxed">
                  Every piece is proportioned for spatial calm—machined from solid brass, Bohemian optical crystal, and Spanish alabaster with concealed zero-flicker LED engineering.
                </p>
              </motion.div>

              {/* Category Filter Controls — Stationary Fixed-Height Bar */}
              <div
                role="tablist"
                aria-label="Filter lighting collection by category"
                className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#1C1A17]/10 pb-6"
              >
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`min-w-[126px] px-4 py-2.5 text-xs font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 border ${
                        isActive
                          ? 'bg-[#1C1A17] text-[#F8F6F1] border-[#1C1A17]'
                          : 'bg-transparent text-[#4A443E] border-[#1C1A17]/15 hover:border-[#1C1A17]/45 hover:text-[#1C1A17]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Collection Grid */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {filteredPieces.map((piece, idx) => (
                  <motion.article
                    key={piece.id}
                    layout="position"
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_LUXURY }}
                    className="group flex flex-col justify-between bg-[#EFECE6]/55 border border-[#1C1A17]/10"
                  >
                    <div>
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181613]">
                        {piece.image ? (
                          <img
                            src={piece.image}
                            alt={piece.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        ) : (
                          <LuminaireIllustration
                            variant={piece.illustrationVariant || 'ring'}
                            title={piece.name}
                          />
                        )}
                      </div>

                      <div className="p-6">
                        <div className="text-xs text-[#6E675F] flex items-center gap-2">
                          <span className="tabular-nums">{piece.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>{piece.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{piece.kelvin}</span>
                        </div>

                        <h3 className="font-display text-2xl font-medium text-[#1C1A17] mt-2">
                          {piece.name}
                        </h3>
                        <p className="text-sm text-[#4A443E] mt-1.5 leading-relaxed">
                          {piece.subtitle}
                        </p>

                        <div className="mt-5 pt-4 border-t border-[#1C1A17]/10 flex items-center justify-between text-xs text-[#4A443E]">
                          <span className="tabular-nums">{piece.wattage}</span>
                          <span className="font-medium text-[#1C1A17] tabular-nums">
                            {piece.priceGuide}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <button
                        type="button"
                        onClick={() => setSelectedPiece(piece)}
                        className="w-full py-3 px-4 border border-[#1C1A17]/20 text-xs font-medium tracking-wider uppercase text-[#1C1A17] hover:bg-[#1C1A17] hover:text-[#F8F6F1] transition-colors duration-150 flex items-center justify-between"
                      >
                        <span>Inspect Specifications</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================
              SECTION 3: ELECTRICAL ENGINEERING & INTERACTIVE SCENE LAB
          ================================================================ */}
          <section id="electrical" className="py-24 md:py-32 bg-[#121110] text-[#F8F6F1]">
            <div className="max-w-[1320px] mx-auto px-6 md:px-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: EASE_LUXURY }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#F8F6F1]/12 items-end"
              >
                <div className="lg:col-span-7">
                  <p className="text-xs tracking-[0.16em] uppercase text-[#C9A76E] mb-3">
                    02 · Electrical Engineering &amp; Control
                  </p>
                  <h2 className="font-display text-3xl md:text-5xl font-medium text-[#F8F6F1] leading-[1.1] [text-wrap:balance]">
                    Precision power distribution beneath effortless illumination.
                  </h2>
                </div>
                <p className="lg:col-span-5 text-sm md:text-base text-[#F8F6F1]/75 leading-relaxed">
                  Luxury fixtures fail when wired to unstable circuits. Our electrical engineers design dedicated DALI-2 dimming buses, motorized hoist cradles, and surge-protected distribution boards tailored for reliable residential and hospitality performance.
                </p>
              </motion.div>

              {/* Interactive Color Temperature & Dimming Simulator */}
              <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto min-h-[340px] overflow-hidden border border-[#F8F6F1]/12 bg-[#1A1815]">
                  <img
                    src={SMART_ELECTRICAL_IMAGE}
                    alt="Architectural travertine corridor with flush smart dimming keypad and recessed cove illumination"
                    referrerPolicy="no-referrer"
                    style={{ filter: activeScene.filterCss }}
                    className="w-full h-full object-cover transition-[filter] duration-500 ease-out"
                  />
                  <div
                    aria-hidden="true"
                    style={{ backgroundColor: activeScene.tintOverlay }}
                    className="absolute inset-0 pointer-events-none transition-colors duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#121110]/85 via-transparent to-transparent pointer-events-none"
                  />

                  <div className="absolute bottom-0 inset-x-0 p-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <div className="text-xs text-[#C9A76E] tracking-wide">
                        Active Scene · {activeScene.kelvin} · {activeScene.dimLevel}% Output
                      </div>
                      <div className="font-display text-2xl text-[#F8F6F1] mt-1">
                        {activeScene.moodTitle}
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-xs text-[#F8F6F1]/85 tabular-nums">
                      <div>
                        <span className="block text-[#F8F6F1]/55">Load</span>
                        <span className="font-medium">{activeScene.wattDraw}</span>
                      </div>
                      <div>
                        <span className="block text-[#F8F6F1]/55">Current</span>
                        <span className="font-medium">{activeScene.amps}</span>
                      </div>
                      <div>
                        <span className="block text-[#F8F6F1]/55">Target Lux</span>
                        <span className="font-medium">{activeScene.lux}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulator Controls & Readout */}
                <div className="lg:col-span-5 flex flex-col justify-between bg-[#1A1815] border border-[#F8F6F1]/12 p-7 md:p-9">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-[#F8F6F1]">
                      Interactive Spectrum &amp; Load Preview
                    </h3>
                    <p className="text-sm text-[#F8F6F1]/70 mt-2 leading-relaxed">
                      Select a DALI-2 calibrated scene below to preview spatial warmth, illuminance levels, and real-time electrical load draw.
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-2.5">
                      {LIGHTING_SCENES.map((scene) => {
                        const selected = scene.id === activeScene.id;
                        return (
                          <button
                            key={scene.id}
                            type="button"
                            onClick={() => setActiveSceneId(scene.id)}
                            className={`px-3.5 py-3 text-left text-xs border transition-colors duration-150 ${
                              selected
                                ? 'bg-[#C9A76E] text-[#121110] border-[#C9A76E] font-semibold'
                                : 'bg-[#121110] text-[#F8F6F1]/80 border-[#F8F6F1]/15 hover:border-[#C9A76E]/60'
                            }`}
                          >
                            <span className="block tabular-nums">{scene.kelvin}</span>
                            <span className="block mt-0.5 opacity-85 truncate">
                              {scene.label.replace(`${scene.kelvin} `, '')}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeScene.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="mt-6 pt-6 border-t border-[#F8F6F1]/10"
                      >
                        <p className="text-sm leading-relaxed text-[#F8F6F1]/80">
                          {activeScene.description}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#F8F6F1]/10 flex items-center justify-between text-xs text-[#F8F6F1]/65">
                    <span>Compatible Protocols</span>
                    <span className="text-[#C9A76E]">DALI-2 · KNX · Lutron · 0–10V</span>
                  </div>
                </div>
              </div>

              {/* 4 Electrical Engineering Pillars */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                {ELECTRICAL_CAPABILITIES.map((cap, idx) => (
                  <motion.div
                    key={cap.index}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_LUXURY }}
                    className="p-7 border border-[#F8F6F1]/12 bg-[#161412] flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs text-[#C9A76E] tabular-nums">{cap.index}.</div>
                      <h3 className="font-display text-2xl font-medium text-[#F8F6F1] mt-1.5">
                        {cap.title}
                      </h3>
                      <p className="text-sm text-[#F8F6F1]/72 mt-2.5 leading-relaxed">
                        {cap.detail}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#F8F6F1]/10 text-xs text-[#F8F6F1]/60 tabular-nums">
                      {cap.spec}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================
              SECTION 4: ATELIER CRAFTSMANSHIP & 4-STAGE PROCESS
          ================================================================ */}
          <section id="atelier" className="py-24 md:py-32 bg-[#EFECE6]">
            <div className="max-w-[1320px] mx-auto px-6 md:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                {/* Left Image Column */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.75, ease: EASE_LUXURY }}
                  className="lg:col-span-5 relative min-h-[360px] bg-[#181613] overflow-hidden"
                >
                  <img
                    src={ATELIER_CRAFT_IMAGE}
                    alt="Sky City atelier workbench with precision-machined brass chandelier rings, optical glass rods, and LED drivers"
                    referrerPolicy="no-referrer"
                    className="w-full h-full lg:h-full object-cover"
                  />
                </motion.div>

                {/* Right 4-Stage Process Column */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs tracking-[0.16em] uppercase text-[#8C6D3F] mb-3">
                      03 · Atelier &amp; Commissioning
                    </p>
                    <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1C1A17] leading-[1.1] [text-wrap:balance]">
                      From architectural blueprint to balanced evening glow.
                    </h2>
                    <p className="mt-4 text-sm md:text-base text-[#4A443E] leading-relaxed max-w-2xl">
                      Whether retrofitting an existing residence or collaborating with architects during slab construction, every commission follows four disciplined engineering milestones.
                    </p>
                  </div>

                  <div className="mt-10 divide-y divide-[#1C1A17]/12 border-t border-b border-[#1C1A17]/12">
                    {ATELIER_STAGES.map((item, idx) => (
                      <motion.div
                        key={item.step}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: idx * 0.07, ease: EASE_LUXURY }}
                        className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
                      >
                        <div className="sm:col-span-9">
                          <h3 className="text-base font-semibold text-[#1C1A17]">
                            {item.step}
                          </h3>
                          <p className="text-sm text-[#4A443E] mt-1 leading-relaxed">
                            {item.summary}
                          </p>
                        </div>
                        <div className="sm:col-span-3 sm:text-right text-xs font-medium text-[#8C6D3F] tabular-nums">
                          {item.timeline}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Materiality Library Row */}
              <div className="mt-16 pt-12 border-t border-[#1C1A17]/12">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
                  <h3 className="font-display text-2xl md:text-3xl font-medium text-[#1C1A17]">
                    Material Specification Index
                  </h3>
                  <span className="text-xs text-[#6E675F]">
                    Raw materials tested for thermal &amp; coastal humidity durability
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {MATERIAL_LIBRARY.map((mat) => (
                    <div
                      key={mat.name}
                      className="p-6 bg-[#F8F6F1] border border-[#1C1A17]/10"
                    >
                      <div className="text-xs text-[#8C6D3F]">{mat.origin}</div>
                      <div className="font-display text-xl font-medium text-[#1C1A17] mt-1">
                        {mat.name}
                      </div>
                      <p className="text-xs leading-relaxed text-[#4A443E] mt-2.5">
                        {mat.property}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ================================================================
              SECTION 5: SIGNATURE INSTALLATIONS & CLIENT PROOF
          ================================================================ */}
          <section id="projects" className="py-24 md:py-32 bg-[#F8F6F1]">
            <div className="max-w-[1320px] mx-auto px-6 md:px-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: EASE_LUXURY }}
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#1C1A17]/12"
              >
                <div className="max-w-xl">
                  <p className="text-xs tracking-[0.16em] uppercase text-[#8C6D3F] mb-3">
                    04 · Proven Commissions
                  </p>
                  <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1C1A17] leading-[1.1] [text-wrap:balance]">
                    Landmark Installations &amp; Architect Testimonials
                  </h2>
                </div>
                <p className="text-sm md:text-base text-[#4A443E] max-w-md leading-relaxed">
                  Measured photometric outcomes and verified reliability across private residences, penthouses, and diplomatic estates.
                </p>
              </motion.div>

              <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {SIGNATURE_PROJECTS.map((proj, idx) => (
                  <motion.article
                    key={proj.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE_LUXURY }}
                    className="flex flex-col justify-between bg-[#EFECE6]/45 border border-[#1C1A17]/12 p-7 md:p-8"
                  >
                    <div>
                      <div className="text-xs text-[#6E675F]">{proj.location}</div>
                      <h3 className="font-display text-2xl font-medium text-[#1C1A17] mt-1.5">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-[#8C6D3F] mt-2 font-medium">{proj.scope}</p>

                      {/* Quantitative Metrics */}
                      <div className="mt-6 grid grid-cols-3 gap-3 py-4 border-y border-[#1C1A17]/10">
                        {proj.metrics.map((metric) => (
                          <div key={metric.label}>
                            <div className="font-display text-2xl font-medium text-[#1C1A17] tabular-nums">
                              {metric.value}
                            </div>
                            <div className="text-[11px] text-[#6E675F] mt-0.5 leading-snug">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <blockquote className="mt-6 text-sm leading-relaxed text-[#38332E]">
                        “{proj.quote}”
                      </blockquote>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#1C1A17]/10">
                      <div className="text-sm font-medium text-[#1C1A17]">{proj.author}</div>
                      <div className="text-xs text-[#6E675F] mt-0.5">{proj.role}</div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================
              SECTION 6: TECHNICAL STANDARDS, SAFETY & FAQ
          ================================================================ */}
          <section id="specifications" className="py-24 md:py-32 bg-[#161412] text-[#F8F6F1]">
            <div className="max-w-[1320px] mx-auto px-6 md:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Technical Matrix */}
                <div className="lg:col-span-5">
                  <p className="text-xs tracking-[0.16em] uppercase text-[#C9A76E] mb-3">
                    05 · Technical Compliance
                  </p>
                  <h2 className="font-display text-3xl md:text-4xl font-medium text-[#F8F6F1] leading-[1.12] [text-wrap:balance]">
                    Electrical Standards &amp; Warranty Benchmarks
                  </h2>
                  <p className="mt-4 text-sm text-[#F8F6F1]/72 leading-relaxed">
                    Every chandelier assembly and wiring loom is bench-tested under load prior to dispatch.
                  </p>

                  <dl className="mt-8 divide-y divide-[#F8F6F1]/12 border-t border-b border-[#F8F6F1]/12">
                    {TECHNICAL_SPECS.map((row) => (
                      <div key={row.parameter} className="py-3.5 flex flex-col gap-1">
                        <dt className="text-xs text-[#F8F6F1]/55">{row.parameter}</dt>
                        <dd className="text-sm text-[#F8F6F1] font-medium tabular-nums">
                          {row.specification}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Side-by-Side Interactive FAQ (Zero Button Position Shift!) */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs tracking-[0.16em] uppercase text-[#C9A76E] mb-3">
                      Engineering &amp; Commissioning FAQ
                    </p>
                    <h3 className="font-display text-3xl font-medium text-[#F8F6F1] mb-8">
                      Technical Answers for Clients &amp; Architects
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-12 border border-[#F8F6F1]/12 bg-[#121110]">
                      {/* Fixed Question Buttons List */}
                      <div className="md:col-span-6 divide-y divide-[#F8F6F1]/10 border-b md:border-b-0 md:border-r border-[#F8F6F1]/12">
                        {FAQ_ITEMS.map((item, index) => {
                          const isSelected = item.id === activeFaq.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setActiveFaqId(item.id)}
                              className={`w-full text-left px-5 py-4 transition-colors duration-150 flex items-start gap-3 ${
                                isSelected
                                  ? 'bg-[#C9A76E]/15 text-[#F8F6F1]'
                                  : 'bg-transparent text-[#F8F6F1]/72 hover:bg-[#F8F6F1]/5 hover:text-[#F8F6F1]'
                              }`}
                            >
                              <span className="text-xs text-[#C9A76E] tabular-nums shrink-0 mt-0.5">
                                0{index + 1}.
                              </span>
                              <span className="text-xs sm:text-sm leading-snug font-medium">
                                {item.question}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Fixed-Place Answer Panel */}
                      <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between min-h-[280px] bg-[#1A1815]">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeFaq.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="text-xs text-[#C9A76E] uppercase tracking-wider">
                              Specification Answer
                            </div>
                            <h4 className="font-display text-2xl text-[#F8F6F1] mt-2 leading-snug">
                              {activeFaq.question}
                            </h4>
                            <p className="mt-4 text-sm leading-relaxed text-[#F8F6F1]/80">
                              {activeFaq.answer}
                            </p>
                          </motion.div>
                        </AnimatePresence>

                        <div className="mt-8 pt-4 border-t border-[#F8F6F1]/10 flex items-center justify-between text-xs text-[#F8F6F1]/60">
                          <span>Need CAD or wiring drawings?</span>
                          <a
                            href={buildWhatsAppUrl(
                              `Hello Sky City Luxury Light, I have a technical question regarding: ${activeFaq.question}`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#C9A76E] hover:underline inline-flex items-center gap-1"
                          >
                            <span>Ask on WhatsApp</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================================================================
              SECTION 7: PRIVATE CONSULTATION & SHOWROOM CONTACT
          ================================================================ */}
          <section id="consultation" className="py-24 md:py-32 bg-[#F8F6F1]">
            <div className="max-w-[1320px] mx-auto px-6 md:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left Showroom & Direct WhatsApp Info */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <p className="text-xs tracking-[0.16em] uppercase text-[#8C6D3F] mb-3">
                      06 · Private Consultation
                    </p>
                    <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1C1A17] leading-[1.08] [text-wrap:balance]">
                      Commission light for your space.
                    </h2>
                    <p className="mt-5 text-sm md:text-base text-[#4A443E] leading-relaxed">
                      Share your architectural plans or schedule a private lighting assessment. Our engineers respond with tailored fixture sizing, electrical load schematics, and transparent pricing.
                    </p>

                    <div className="mt-10 space-y-5 border-t border-[#1C1A17]/12 pt-8 text-sm">
                      <div className="flex items-start gap-3.5">
                        <Phone className="w-4 h-4 text-[#8C6D3F] mt-1 shrink-0" />
                        <div>
                          <div className="text-xs text-[#6E675F]">Direct Concierge &amp; WhatsApp</div>
                          <a
                            href={buildWhatsAppUrl(
                              'Hello Sky City Luxury Light, I would like to schedule a consultation.'
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#1C1A17] hover:text-[#8C6D3F] tabular-nums transition-colors"
                          >
                            {WHATSAPP_DISPLAY}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5">
                        <MapPin className="w-4 h-4 text-[#8C6D3F] mt-1 shrink-0" />
                        <div>
                          <div className="text-xs text-[#6E675F]">Atelier &amp; Showroom</div>
                          <div className="font-medium text-[#1C1A17]">
                            Victoria Island Design District · Nationwide Installation
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5">
                        <Clock className="w-4 h-4 text-[#8C6D3F] mt-1 shrink-0" />
                        <div>
                          <div className="text-xs text-[#6E675F]">Consultation Hours</div>
                          <div className="font-medium text-[#1C1A17] tabular-nums">
                            Monday – Saturday · 09:00 – 18:00
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5">
                        <ShieldCheck className="w-4 h-4 text-[#8C6D3F] mt-1 shrink-0" />
                        <div>
                          <div className="text-xs text-[#6E675F]">Trade &amp; Architect Desk</div>
                          <div className="font-medium text-[#1C1A17]">
                            IES Photometric Files &amp; CAD Blocks Available
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Consultation Request Form */}
                <div className="lg:col-span-7 bg-[#EFECE6] border border-[#1C1A17]/12 p-7 md:p-10">
                  <h3 className="font-display text-2xl md:text-3xl font-medium text-[#1C1A17]">
                    Request Site Assessment or Custom Quote
                  </h3>
                  <p className="text-xs text-[#6E675F] mt-1.5">
                    All inquiries are reviewed by a senior lighting engineer within 2 business hours.
                  </p>

                  <form onSubmit={handleConsultationSubmit} noValidate className="mt-7 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="full-name"
                          className="block text-xs font-medium text-[#1C1A17] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="full-name"
                          type="text"
                          required
                          value={formState.fullName}
                          onChange={(e) =>
                            setFormState({ ...formState, fullName: e.target.value })
                          }
                          placeholder="e.g. Chinedu Eze"
                          className="w-full px-4 py-3 text-sm bg-[#F8F6F1] border border-[#1C1A17]/18 text-[#1C1A17] placeholder:text-[#6E675F]/60 focus:outline-none focus:border-[#8C6D3F]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone-number"
                          className="block text-xs font-medium text-[#1C1A17] mb-1.5"
                        >
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="phone-number"
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({ ...formState, phone: e.target.value })
                          }
                          placeholder="e.g. 0813 401 8594"
                          className="w-full px-4 py-3 text-sm bg-[#F8F6F1] border border-[#1C1A17]/18 text-[#1C1A17] placeholder:text-[#6E675F]/60 focus:outline-none focus:border-[#8C6D3F] tabular-nums"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="email-address"
                          className="block text-xs font-medium text-[#1C1A17] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="email-address"
                          type="email"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                          placeholder="name@studio.com"
                          className="w-full px-4 py-3 text-sm bg-[#F8F6F1] border border-[#1C1A17]/18 text-[#1C1A17] placeholder:text-[#6E675F]/60 focus:outline-none focus:border-[#8C6D3F]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="project-scope"
                          className="block text-xs font-medium text-[#1C1A17] mb-1.5"
                        >
                          Project Scope
                        </label>
                        <select
                          id="project-scope"
                          value={formState.projectScope}
                          onChange={(e) =>
                            setFormState({ ...formState, projectScope: e.target.value })
                          }
                          className="w-full px-4 py-3 text-sm bg-[#F8F6F1] border border-[#1C1A17]/18 text-[#1C1A17] focus:outline-none focus:border-[#8C6D3F]"
                        >
                          <option>Residential Chandelier &amp; Wiring</option>
                          <option>Double-Height Foyer Commission</option>
                          <option>Full DALI-2 / Smart Home Electrical</option>
                          <option>Hospitality / Commercial Lobby</option>
                          <option>Motorized Chandelier Hoist Retrofit</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="ceiling-height"
                        className="block text-xs font-medium text-[#1C1A17] mb-1.5"
                      >
                        Approximate Ceiling Height
                      </label>
                      <select
                        id="ceiling-height"
                        value={formState.ceilingHeight}
                        onChange={(e) =>
                          setFormState({ ...formState, ceilingHeight: e.target.value })
                        }
                        className="w-full px-4 py-3 text-sm bg-[#F8F6F1] border border-[#1C1A17]/18 text-[#1C1A17] focus:outline-none focus:border-[#8C6D3F]"
                      >
                        <option>Standard (2.8m – 3.5m)</option>
                        <option>Double Height (4.5m – 7m)</option>
                        <option>Grand Atrium (7m – 14m)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="project-notes"
                        className="block text-xs font-medium text-[#1C1A17] mb-1.5"
                      >
                        Space Details &amp; Fixture Preferences
                      </label>
                      <textarea
                        id="project-notes"
                        rows={3}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({ ...formState, message: e.target.value })
                        }
                        placeholder="Share room dimensions, preferred finishes, or construction stage..."
                        className="w-full px-4 py-3 text-sm bg-[#F8F6F1] border border-[#1C1A17]/18 text-[#1C1A17] placeholder:text-[#6E675F]/60 focus:outline-none focus:border-[#8C6D3F] resize-none"
                      />
                    </div>

                    {/* Stationary Button Row */}
                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                      <button
                        type="submit"
                        className="min-w-[230px] px-7 py-3.5 bg-[#1C1A17] hover:bg-[#B08D57] text-[#F8F6F1] hover:text-[#121110] text-xs font-semibold tracking-wider uppercase transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        Submit Inquiry
                      </button>

                      <a
                        href={buildWhatsAppUrl(
                          `Hello Sky City Luxury Light, my name is ${
                            formState.fullName || 'a prospective client'
                          }. Project: ${formState.projectScope} (${formState.ceilingHeight}). ${
                            formState.message
                          }`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-w-[230px] inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#1C1A17]/25 hover:border-[#1C1A17] text-xs font-semibold tracking-wider uppercase text-[#1C1A17] transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <span>Send via WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>

                    {/* Reserved Feedback Area Below Buttons */}
                    <div className="min-h-[48px]" aria-live="polite">
                      {formError && (
                        <div className="p-3.5 bg-[#1C1A17] text-[#F8F6F1] text-xs border border-[#B08D57]">
                          {formError}
                        </div>
                      )}
                      {formSubmitted && (
                        <div className="p-4 bg-[#F8F6F1] border border-[#8C6D3F] text-xs text-[#1C1A17] flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#8C6D3F] shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold">
                              Consultation dossier logged for {formState.fullName}.
                            </span>{' '}
                            Our lead engineer will reach out on{' '}
                            <span className="tabular-nums font-medium">{formState.phone}</span>, or you may tap “Send via WhatsApp” for immediate routing to {WHATSAPP_DISPLAY}.
                          </div>
                        </div>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Quiet Minimalist Footer */}
        <footer className="bg-[#121110] text-[#F8F6F1] border-t border-[#F8F6F1]/10">
          <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="font-display text-2xl font-medium tracking-wide">
                Sky City Luxury Light
              </div>
              <p className="text-xs text-[#F8F6F1]/60 mt-1.5">
                Architectural Chandeliers &amp; Certified Electrical Engineering · WhatsApp {WHATSAPP_DISPLAY}
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-xs text-[#F8F6F1]/75">
              <a href="#hero" className="hover:text-[#C9A76E] transition-colors">
                Overview
              </a>
              <a href="#collections" className="hover:text-[#C9A76E] transition-colors">
                Collections
              </a>
              <a href="#electrical" className="hover:text-[#C9A76E] transition-colors">
                Electrical
              </a>
              <a href="#atelier" className="hover:text-[#C9A76E] transition-colors">
                Atelier
              </a>
              <a href="#projects" className="hover:text-[#C9A76E] transition-colors">
                Projects
              </a>
              <a href="#specifications" className="hover:text-[#C9A76E] transition-colors">
                Specifications
              </a>
              <a href="#consultation" className="hover:text-[#C9A76E] transition-colors">
                Consultation
              </a>
            </nav>

            <div className="text-xs text-[#F8F6F1]/50 tabular-nums">
              © {new Date().getFullYear()} Sky City Luxury Light. All rights reserved.
            </div>
          </div>
        </footer>

        <SpecModal piece={selectedPiece} onClose={() => setSelectedPiece(null)} />
        <WhatsAppWidget />
      </div>
    </MotionConfig>
  );
}
