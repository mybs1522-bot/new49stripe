import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Star, CheckCircle, CheckCircle2, X, ChevronDown,
  Download, Zap, Gift, MessageCircle, Check, ShieldCheck
} from 'lucide-react';
import { FRONT_END_COURSES, FRONT_END_PRICE, FRONT_END_ORIGINAL_PRICE } from '../constants';
import { useCurrency } from '../contexts/CurrencyContext';
import { HeroReelPlayer } from '../components/HeroReelPlayer';
import { AnimatedPriceSlash } from '../components/AnimatedPriceSlash';
import { LiveClassesBanner, RendersBanner } from '../components/PromoBanners';
import { SketchToRenderShowcase } from '../components/SketchToRender';
import TeamSection from '../components/ui/team';
import {
  Logo, Pattern,
  WHO_IS_THIS_FOR, TRANSFORMATION_STORIES,
  FREE_BONUSES, TESTIMONIALS_LANDING, FAQ_ITEMS_LANDING,
  SocialCommentsSlider
} from './LandingHelpers';

const getSameDayDate = () => {
  const d = new Date();
  const day = d.getDate();
  const month = d.toLocaleString('en-US', { month: 'short' });
  const s = ['th', 'st', 'nd', 'rd'];
  const v = day % 100;
  const suffix = s[(v - 20) % 10] || s[v] || s[0];
  return `${day}${suffix} ${month}`;
};

/* ─── Sticky-bar label that flips between two calls to action ─── */
const STICKY_LABELS = ['Start Earning', 'Download Now'];
const RotatingCtaLabel = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setI((n) => (n + 1) % STICKY_LABELS.length), 2200);
    return () => window.clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid overflow-hidden" aria-live="off">
      {STICKY_LABELS.map((l) => (
        <span key={l} className="invisible col-start-1 row-start-1 whitespace-nowrap" aria-hidden="true">{l}</span>
      ))}
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={i}
          className="col-start-1 row-start-1 whitespace-nowrap text-center"
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-110%', opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          {STICKY_LABELS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

/* ─── REUSABLE PREMIUM CTA WITH TIMER (COMPACT CONVERSION-OPTIMIZED) ─── */
const CtaWithTimer = ({
  timeLeft,
  onClick,
  variant = 'default',
  title = 'GET ALL 3 COURSES NOW',
}: {
  timeLeft?: { h: number; m: number; s: number };
  onClick: () => void;
  variant?: 'default' | 'dark' | 'white';
  title?: string;
}) => {
  const f = (v: number) => v.toString().padStart(2, '0');
  const isDark = variant === 'dark';

  return (
    <div className={`border ${
      isDark
        ? 'border-zinc-800 bg-zinc-900 text-white'
        : 'border-zinc-200/90 bg-white text-zinc-950 shadow-md'
    } rounded-2xl p-3.5 sm:p-5 relative overflow-hidden max-w-lg mx-auto text-center`}>
      <div className="relative z-10 flex flex-col items-center gap-2.5 sm:gap-3">

        {/* Compact Urgency & Live Countdown Bar */}
        <div className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl border text-xs ${
          isDark
            ? 'bg-zinc-950/80 border-zinc-800 text-zinc-200'
            : 'bg-red-50/90 border-red-200/70 text-red-950'
        }`}>
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="size-2 rounded-full bg-red-500 animate-pulse shrink-0" />
            <span className="font-heading font-bold text-[11px] sm:text-xs leading-tight text-left">
              Limited Time Offer • <span className="whitespace-nowrap">Ends {getSameDayDate()}</span>
            </span>
          </div>

          {timeLeft && (
            <div className={`flex items-center gap-1 font-mono text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-md border shrink-0 ${
              isDark
                ? 'bg-zinc-900 border-zinc-700 text-amber-400'
                : 'bg-white border-red-200 text-red-600 shadow-2xs'
            }`}>
              <span>{f(timeLeft.h)}h</span>
              <span className="text-zinc-400">:</span>
              <span>{f(timeLeft.m)}m</span>
              <span className="text-zinc-400">:</span>
              <span className="text-red-500 font-extrabold">{f(timeLeft.s)}s</span>
            </div>
          )}
        </div>

        {/* Pricing Anchor with Animated Viewport Slash & Sale Reveal */}
        <AnimatedPriceSlash isDark={isDark} />

        {/* High Conversion 3D Action Button */}
        <button
          onClick={onClick}
          className={`w-full py-3.5 sm:py-4 px-5 font-heading font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 group cursor-pointer select-none ${
            isDark ? 'btn-3d-light' : 'btn-3d'
          }`}
        >
          <span className="tracking-wide uppercase">{title}</span>
          <Download size={18} className="group-hover:translate-y-0.5 transition-transform shrink-0 stroke-[2.5]" />
        </button>

        {/* Compact Trust Points */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] text-zinc-500 font-medium">
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 size={12} className="text-emerald-600 shrink-0" /> Instant Access
          </span>
          <span className="text-zinc-300">•</span>
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 size={12} className="text-emerald-600 shrink-0" /> Free AI Software
          </span>
          <span className="text-zinc-300">•</span>
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 size={12} className="text-emerald-600 shrink-0" /> 7-Day Money-Back
          </span>
        </div>

      </div>
    </div>
  );
};

/* ─── FLUID CHANGING AUDIENCE TEXT ─── */
const ChangingAudienceText: React.FC = () => {
  const audiences = [
    'Newcomers',
    'Students',
    'Interior Designers',
    'Architects',
    'Contractors',
    'Freelancers',
    'Civil Engineers',
    '3D Artists'
  ];
  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % audiences.length);
        setIsTransitioning(false);
      }, 220);
    }, 2200);
    return () => clearInterval(timer);
  }, [audiences.length]);

  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm text-zinc-700 font-medium mb-3.5 px-2">
      <span className="font-heading font-medium text-zinc-600">This course is perfect for</span>
      <span className="inline-flex items-center justify-center min-w-[130px] sm:min-w-[155px] h-7 px-3 bg-zinc-100 border border-zinc-200/90 rounded-full font-heading font-bold text-zinc-950 shadow-2xs overflow-hidden">
        <span
          className={`inline-block transition-transform transition-opacity duration-200 ease-out ${
            isTransitioning ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >
          {audiences[index]}
        </span>
      </span>
    </div>
  );
};

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  const [timeLeft, setTimeLeft] = useState(() => {
    const D = (3 * 3600 + 36 * 60 + 20) * 1000, r = D - (Date.now() % D);
    return { h: Math.floor((r / 3600000) % 24), m: Math.floor((r / 60000) % 60), s: Math.floor((r / 1000) % 60) };
  });

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showExitModal, setShowExitModal] = useState(false);
  const [hasShownExitModal, setHasShownExitModal] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'ViewContent', {
        content_name: 'Avada Design — SketchUp + V-Ray + D5 Render AI',
        value: FRONT_END_PRICE,
        currency: 'USD'
      });
    }
  }, []);

  // Timer Tick
  useEffect(() => {
    const calc = () => {
      const D = (3 * 3600 + 36 * 60 + 20) * 1000, now = Date.now(), r = D - (now % D);
      setTimeLeft({ h: Math.floor((r / 3600000) % 24), m: Math.floor((r / 60000) % 60), s: Math.floor((r / 1000) % 60) });
    };
    const t = setInterval(calc, 1000); calc(); return () => clearInterval(t);
  }, []);

  // Exit-Intent Trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownExitModal) {
        setShowExitModal(true);
        setHasShownExitModal(true);
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShownExitModal]);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (showExitModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showExitModal]);

  const formatTime = (val: number) => val.toString().padStart(2, '0');

  const openPaymentModal = () => {
    setShowExitModal(false);
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'InitiateCheckout');
    }
    navigate('/checkout');
  };

  return (
    <div className="relative min-h-screen bg-white text-zinc-950 font-sans selection:bg-zinc-200 selection:text-zinc-900 overflow-x-clip">
      <div className="w-full relative z-10">
        <div className="mx-auto px-4 md:max-w-4xl">
          <main>

            {/* ═══ 1. HERO SECTION ═══ */}
            <section className="screen-line-before screen-line-after border-x border-grid pt-5 sm:pt-8 pb-8 bg-white text-center">
              <div className="px-2 sm:px-4">

                {/* Badge */}
                <div className="mb-5 phone-landing-1 inline-flex items-center gap-2 px-5 py-2 bg-zinc-900 rounded-full shadow-sm">
                  <span className="text-[11px] sm:text-xs font-bold text-white tracking-wide">
                    Start charging $500–$1,500 for designing and rendering.
                  </span>
                </div>

                {/* Main Headline */}
                <h1 className="tracking-tight mb-2 w-full phone-landing-2">
                  <span className="block text-3xl sm:text-5xl md:text-6xl font-display font-black text-zinc-950 leading-[1.1]">
                    Learn to Design
                  </span>
                  <span className="block text-3xl sm:text-5xl md:text-6xl font-display font-black leading-[1.1] mt-1">
                    <span className="text-emerald-600">Homes</span>
                    <span className="text-zinc-950">, </span>
                    <span className="text-emerald-600">Offices</span>
                    {' '}<span className="italic font-serif text-zinc-700 font-normal text-2xl sm:text-4xl md:text-5xl">&amp;</span>{' '}
                    <span className="text-emerald-600">Villas</span>
                  </span>
                </h1>

                {/* Italic subtitle */}
                <p className="text-base sm:text-xl italic text-zinc-600 mb-3 font-medium phone-landing-3" style={{ fontFamily: 'Georgia, serif' }}>
                  and show real 3D to clients.
                </p>

                {/* PDR line */}
                <p className="text-sm sm:text-base text-zinc-900 font-bold mb-1 phone-landing-3">
                  Learn <span className="font-black">PDR</span> — Planning, Designing &amp; Rendering
                </p>
                <p className="text-xs sm:text-sm text-zinc-400 mb-6 phone-landing-3">
                  One bundle. Everything included. Only <strong className="text-zinc-900">{formatPrice(FRONT_END_PRICE)}</strong>
                </p>

                {/* Quote + Video Card */}
                <div className="w-full max-w-3xl mx-auto bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-5 sm:px-7 sm:py-7 text-left mb-6 phone-landing-4">
                  <p className="text-sm sm:text-base italic text-zinc-700 mb-2.5 leading-relaxed">
                    "In our business of Architecture and Design, <strong className="text-zinc-950 not-italic">Planning, Design and Rendering</strong> matter the most."
                  </p>
                  <p className="text-sm sm:text-base text-zinc-600 mb-1.5">
                    The question isn't <em>if</em> you can. It's...
                  </p>
                  <p className="text-lg sm:text-xl font-black text-red-600 mb-4">
                    How to do it FASTER?
                  </p>

                  {/* 16:9 Sales Video (SketchUp -> render), streamed from Bunny Stream */}
                  <HeroReelPlayer
                    aspect="landscape"
                    poster="/videos/hero-sales-poster.jpg"
                    bunnyEmbed="https://iframe.mediadelivery.net/embed/494628/3c7fcde8-d05d-4877-adc3-670947e72db3"
                    bunnyPrimary
                  />

                  <p className="text-sm sm:text-base font-bold text-zinc-800 text-center tracking-wide mt-2">
                    Learn Complete Interior &amp; Exterior Design in one package.
                  </p>
                </div>

                {/* Bottom persuasion text */}
                <div className="w-full max-w-2xl mx-auto mb-5 flex items-start gap-3 px-2">
                  <span className="text-lg mt-0.5 shrink-0">🚀</span>
                  <p className="text-sm sm:text-base text-zinc-700 leading-relaxed text-left">
                    That's exactly why we built this. A complete blueprint — from software basics to client-ready renders — designed to make you <span className="font-bold underline underline-offset-2 decoration-orange-400">job or business ready in just 15 days.</span>
                  </p>
                </div>

                {/* Quick Hero CTA */}
                <div className="max-w-md mx-auto mb-6 px-2">
                  <button
                    onClick={openPaymentModal}
                    className="btn-3d w-full py-3.5 px-6 font-heading font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 group cursor-pointer select-none"
                  >
                    <span className="tracking-wide uppercase">Get Instant Access — {formatPrice(FRONT_END_PRICE)}</span>
                    <Download size={17} className="group-hover:translate-y-0.5 transition-transform shrink-0 stroke-[2.5]" />
                  </button>
                  <p className="mt-2 text-[11px] text-zinc-500 font-medium">
                    <span className="line-through text-zinc-400 mr-1">{formatPrice(FRONT_END_ORIGINAL_PRICE)}</span>
                    <span className="text-emerald-700 font-bold">66% OFF</span> • Lifetime Access • 7-Day Money-Back Guarantee
                  </p>
                </div>

                {/* ═══ COMMUNITY REVIEWS SLIDER ═══ */}
                <SocialCommentsSlider />

                {/* ═══ QUICK SALES GIST ═══ */}
                <div
                  className="max-w-md mx-auto mb-6 rounded-2xl border border-amber-200/70 px-4 py-4 sm:px-5 text-left shadow-2xs"
                  style={{
                    backgroundColor: '#FDF8EE',
                    backgroundImage:
                      'linear-gradient(rgba(180,140,90,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(180,140,90,.12) 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                  }}
                >
                  <p className="text-[15px] sm:text-base leading-snug text-zinc-600">
                    Go from zero to <strong className="text-zinc-950">client-ready 3D renders</strong> in 15 days with SketchUp, V-Ray &amp; D5 Render AI.
                  </p>
                  <ul className="mt-3 space-y-2">
                    {[
                      'No design degree or experience needed',
                      'Charge $2,000–$5,000+ for full design projects',
                      `Lifetime access for a one-time ${formatPrice(FRONT_END_PRICE)}`,
                    ].map((t) => (
                      <li key={t} className="flex items-center gap-2.5 text-[15px] sm:text-base font-semibold text-zinc-950">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-emerald-900 bg-emerald-200/70">
                          <Check className="size-3.5 stroke-[3] text-emerald-950" />
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ═══ MOST IMPORTANT SALE POINTS BEFORE 1ST CTA ═══ */}
                <div className="max-w-3xl mx-auto mb-6">
                  <div className="text-center mb-3">
                    <span className="text-xs sm:text-sm font-heading font-bold text-zinc-950 bg-zinc-100 border border-zinc-200 px-3.5 py-1 rounded-full">
                      <strong>You'll Get</strong>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                    {[
                      {
                        num: '01',
                        icon: '📐',
                        title: 'All 3 Core Courses: SketchUp, V-Ray & D5 AI'
                      },
                      {
                        num: '02',
                        icon: '🛋️',
                        title: '10,000+ Textures & 2,000+ 3D Models'
                      },
                      {
                        num: '03',
                        icon: '⚡',
                        title: 'Free / Student Software Download Links'
                      },
                      {
                        num: '04',
                        icon: '📁',
                        title: 'Freelance Interior Design Projects ($1,000 Value)'
                      },
                      {
                        num: '05',
                        icon: '💬',
                        title: '24/7 Dedicated WhatsApp Team Support'
                      },
                      {
                        num: '06',
                        icon: '📜',
                        title: 'Certified Digital Diploma & 7-Day Guarantee'
                      }
                    ].map((pt, i) => (
                      <div key={i} className="bg-zinc-50 border border-zinc-200/90 rounded-xl p-2.5 sm:p-3 flex items-center gap-3 hover:border-zinc-300 transition-colors duration-150">
                        <div className="flex flex-col items-center shrink-0 w-6">
                          <span className="text-lg leading-none">{pt.icon}</span>
                          <span className="text-[9px] font-mono font-bold text-zinc-400 mt-0.5">{pt.num}</span>
                        </div>
                        <div className="font-heading font-bold text-zinc-950 text-xs sm:text-sm leading-tight">
                          {pt.title}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Fluid Changing Text: This course is perfect for ... */}
                <ChangingAudienceText />

                {/* Primary Hero CTA */}
                <div className="max-w-xl mx-auto mb-6">
                  <CtaWithTimer
                    timeLeft={timeLeft}
                    onClick={openPaymentModal}
                    variant="default"
                    title="GET ALL 3 COURSES NOW"
                  />
                </div>

                {/* $1,000 Worth of Freelance Projects Callout (Above Live Doubt Classes) */}
                <div className="max-w-lg mx-auto mb-6 px-2">
                  <div className="relative overflow-hidden rounded-2xl border-2 border-amber-300/90 bg-gradient-to-br from-amber-50 via-white to-emerald-50/70 p-4 sm:p-5 text-left shadow-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-xl shadow-xs">
                        💼
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                            Learn, Work &amp; Earn
                          </span>
                          <span className="inline-flex items-center rounded-full border border-amber-300 bg-amber-100/80 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                            COMMUNITY BENEFIT
                          </span>
                        </div>
                        <h3 className="font-heading text-base sm:text-lg font-extrabold text-zinc-950 leading-snug">
                          $1,000 Worth of Freelance Projects to Every Student in Our Community
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                          Don&apos;t just watch tutorials — get real freelance projects inside our community so you can <strong className="text-zinc-950">Learn, Work &amp; Earn</strong> from day one.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Doubt Classes Graphic */}
                <div className="max-w-xl mx-auto mb-5 px-2 flex justify-center">
                  <LiveClassesBanner onClick={openPaymentModal} className="max-w-[500px] drop-shadow-sm" />
                </div>

                {/* 15 Days Renders Banner */}
                <div className="max-w-xl mx-auto mb-4 px-2 flex justify-center">
                  <RendersBanner onClick={openPaymentModal} className="max-w-[480px] drop-shadow-sm" />
                </div>

              </div>
            </section>

            <Pattern />

            {/* ═══ STUDENT WORK: SKETCHUP → RENDER BEFORE / AFTER ("What our students model. What they get.") ═══ */}
            <section className="screen-line-before screen-line-after border-x border-grid py-8 sm:py-12 bg-zinc-950 text-white overflow-hidden">
              <SketchToRenderShowcase />

              <div className="text-center mt-6">
                <button
                  onClick={openPaymentModal}
                  className="btn-3d-light px-7 py-3 font-heading font-bold text-xs sm:text-sm cursor-pointer select-none inline-flex items-center gap-2"
                >
                  <span>Make Renders Like These</span>
                  <Download size={15} className="shrink-0 stroke-[2.5]" />
                </button>
              </div>
            </section>

            <Pattern />

            {/* ═══ WE HELP YOU TO (FROM OLD DESIGN, STYLED IN NEW DESIGN) ═══ */}
            <section className="screen-line-before screen-line-after border-x border-grid py-8 sm:py-12 bg-zinc-50/50">
              <div className="px-3 sm:px-4 max-w-3xl mx-auto">
                <div className="text-center mb-6">
                  <span className="text-[10px] sm:text-xs font-mono font-medium text-zinc-700 bg-zinc-100 border border-zinc-200 px-3 py-0.5 rounded-full">
                    🚀 Career &amp; Business Outcomes
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-950 mt-2">
                    We Help You To
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
                  <div className="bg-white border-2 border-amber-300/90 rounded-2xl px-5 py-4 flex items-start gap-3 shadow-2xs">
                    <span className="text-2xl shrink-0">💼</span>
                    <div>
                      <h3 className="text-base font-heading font-bold text-zinc-950">Get a Better Job</h3>
                      <p className="text-xs sm:text-sm text-zinc-600">Higher-paying design roles</p>
                    </div>
                  </div>
                  <div className="bg-white border-2 border-amber-300/90 rounded-2xl px-5 py-4 flex items-start gap-3 shadow-2xs">
                    <span className="text-2xl shrink-0">🏢</span>
                    <div>
                      <h3 className="text-base font-heading font-bold text-zinc-950">Own Design Firm</h3>
                      <p className="text-xs sm:text-sm text-zinc-600">Freelance &amp; studio projects</p>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50/90 border-2 border-orange-300 rounded-2xl px-5 py-5 shadow-2xs">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl shrink-0">🎨</span>
                    <div className="flex-1">
                      <h3 className="text-base font-heading font-bold text-zinc-950 mb-1">3 Interior Design Freelance Projects</h3>
                      <p className="text-xs sm:text-sm text-zinc-600 mb-3">Freelance paid projects to every student to gather real experience</p>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 bg-orange-500 text-white text-xs sm:text-sm font-heading font-bold px-4 py-1.5 rounded-full shadow-xs">Worth $1,000</span>
                        <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                          <ShieldCheck size={14} className="shrink-0" /> Certificate on Completion
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <Pattern />

            {/* ═══ LEARN D5 RENDER AI (FROM OLD DESIGN, STYLED IN NEW DESIGN) ═══ */}
            <section className="screen-line-before screen-line-after border-x border-grid py-8 sm:py-12 bg-white">
              <div className="px-3 sm:px-4 max-w-3xl mx-auto">
                <div className="text-center mb-6">
                  <span className="text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-widest text-orange-600 bg-orange-50 border border-orange-200/80 px-3 py-0.5 rounded-full">
                    AI-Powered Rendering
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-950 mt-2">
                    Learn <span className="text-orange-600">D5 Render AI</span>
                  </h2>
                  <p className="text-zinc-600 text-xs sm:text-sm max-w-xl mx-auto mt-1.5">
                    Create stunning photorealistic renders in real-time — free AI tools that run locally on your system.
                  </p>
                </div>

                <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-lg">
                  <video
                    src="https://rendair-landingpage.s3.us-east-1.amazonaws.com/rendair-ai-chat-03-cc.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </section>

            <Pattern />

            {/* ═══ REAL STUDENT TESTIMONIALS ═══ */}
            <section className="screen-line-before screen-line-after border-x border-grid py-8 sm:py-12 bg-zinc-50/50">
              <div className="px-3 sm:px-4">
                <div className="max-w-xl mx-auto mb-8 sm:mb-10">
                  <CtaWithTimer
                    timeLeft={timeLeft}
                    onClick={openPaymentModal}
                    variant="default"
                    title="GET JOB-READY IN 15 DAYS"
                  />
                </div>

                <div className="text-center mb-6">
                  <span className="text-[10px] sm:text-xs font-mono font-medium text-zinc-700 bg-zinc-100 border border-zinc-200 px-3 py-0.5 rounded-full">
                    💬 Verified student reviews
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-950 mt-2">
                    What Designers &amp; Architects Say
                  </h2>
                </div>

                {/* Featured Transformation Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-6">
                  {TRANSFORMATION_STORIES.map((s, idx) => (
                    <div key={idx} className="bg-white border border-zinc-200 rounded-xl p-4 hover:border-zinc-400 transition-colors duration-150 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2.5">
                          <div className="flex items-center gap-2">
                            <div className="size-8 rounded-full bg-zinc-900 text-white font-mono font-bold flex items-center justify-center text-xs">
                              {s.name.charAt(0)}
                            </div>
                            <div>
                              <h3 className="font-heading font-bold text-zinc-950 text-sm leading-tight">{s.name}</h3>
                              <span className="text-[10px] text-zinc-500 font-mono">{s.role}</span>
                            </div>
                          </div>
                          <span className="bg-emerald-50 text-emerald-800 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border border-emerald-200">
                            {s.emoji} Verified
                          </span>
                        </div>

                        <div className="space-y-1.5 text-xs my-2.5">
                          <p className="text-zinc-500 bg-zinc-50 p-2 rounded-lg"><strong className="text-zinc-700 font-semibold">Before:</strong> {s.before}</p>
                          <p className="text-zinc-800 bg-zinc-100/70 p-2 rounded-lg"><strong className="text-zinc-950 font-semibold">After:</strong> {s.after}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-zinc-100 text-[11px] text-zinc-400 font-mono">
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, i) => <Star key={i} size={11} className="fill-amber-400" />)}
                        </div>
                        <span className="text-emerald-700 font-medium flex items-center gap-1"><CheckCircle size={11} /> Verified Learner</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Testimonials List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {TESTIMONIALS_LANDING.slice(0, 8).map((t, idx) => (
                    <div key={idx} className="bg-white border border-zinc-200 rounded-xl p-3 flex flex-col justify-between text-xs">
                      <div>
                        <div className="flex text-amber-400 mb-1.5">
                          {[...Array(5)].map((_, i) => <Star key={i} size={11} className="fill-amber-400" />)}
                        </div>
                        <p className="text-zinc-600 leading-relaxed mb-2.5">"{t.content}"</p>
                      </div>
                      <div className="pt-2 border-t border-zinc-100">
                        <span className="font-heading font-semibold text-zinc-950 block truncate">{t.name}</span>
                        <span className="text-[10px] font-mono text-zinc-500 block truncate">{t.role} • {t.location}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 50,000+ Students Worldwide Collage & Success Images (from old design) */}
                <div className="max-w-3xl mx-auto mt-8 space-y-4">
                  <p className="text-sm sm:text-base font-heading font-bold uppercase tracking-[0.15em] text-zinc-900 text-center">
                    50,000+ Students Worldwide
                  </p>
                  <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-sm">
                    <img
                      src="https://lh3.googleusercontent.com/d/1MXpuSNzxwru2XaHmFJ3RnC9CL1YcckRS"
                      alt="50,000+ Students Worldwide"
                      className="w-full h-auto rounded-xl object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-sm">
                    <img
                      src="https://lh3.googleusercontent.com/d/1fJGHXqn5Fb12r8FjgLzd0ebPQEHM3i1G"
                      alt="Student Success"
                      className="w-full h-auto rounded-xl object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            </section>

            <Pattern />

            {/* ═══ MEET YOUR DESIGN MENTORS (FROM OLD DESIGN, STYLED IN NEW DESIGN) ═══ */}
            <section className="screen-line-before screen-line-after border-x border-grid bg-white overflow-hidden">
              <TeamSection />
            </section>

            <Pattern />

            {/* ═══ WHO IS THIS FOR ═══ */}
            <section className="screen-line-before screen-line-after border-x border-grid py-8 sm:py-12 bg-white">
              <div className="px-3 sm:px-4">
                <div className="text-center mb-6">
                  <span className="text-[10px] sm:text-xs font-mono font-medium text-zinc-700 bg-zinc-100 border border-zinc-200 px-3 py-0.5 rounded-full">
                    🎯 Who this bundle is for
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-950 mt-2">
                    Designed for Anyone Who Wants to Design Spaces
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                  {WHO_IS_THIS_FOR.map((item, idx) => (
                    <div key={idx} className="bg-zinc-50 border border-zinc-200/90 rounded-xl p-3.5 sm:p-4 transition-colors duration-150 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xl p-1 bg-white rounded-lg border border-zinc-200">{item.icon}</span>
                          <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-zinc-200/80 text-zinc-800 px-2 py-0.5 rounded border border-zinc-300/60">
                            {item.badge}
                          </span>
                        </div>
                        <h3 className="font-heading font-bold text-zinc-950 text-sm sm:text-base mb-1">{item.role}</h3>
                        <p className="text-zinc-600 text-xs leading-relaxed mb-2.5">{item.desc}</p>
                      </div>
                      <div className="pt-2 border-t border-zinc-200/60 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                        <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                        <span><span className="highlight-green">✓ 100% Ideal For You</span></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <Pattern />

            {/* ═══ ALL 3 CORE MASTERCLASSES SHOWCASE (1:1 SQUARE THUMBNAILS) ═══ */}
            <section className="screen-line-before screen-line-after border-x border-grid py-8 sm:py-12 bg-white">
              <div className="px-3 sm:px-4">
                <div className="text-center mb-6">
                  <span className="text-[10px] sm:text-xs font-mono font-medium text-zinc-700 bg-zinc-100 border border-zinc-200 px-3 py-0.5 rounded-full">
                    📚 Complete 3-course pipeline included
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-950 mt-2">
                    SketchUp + V-Ray + D5 Render AI in One Access Pass
                  </h2>
                </div>

                {/* Courses Grid with 1:1 SQUARE THUMBNAILS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {FRONT_END_COURSES.map((c) => (
                    <div key={c.id} className="bg-white border border-zinc-200 rounded-2xl overflow-hidden hover:border-zinc-400 transition-colors duration-150 flex flex-col justify-between shadow-xs">
                      <div>
                        {/* 1:1 SQUARE THUMBNAIL */}
                        <div className="relative aspect-square overflow-hidden bg-zinc-100 border-b border-zinc-200">
                          <img
                            src={c.imageUrl}
                            alt={c.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-2.5 left-2.5 bg-zinc-950/85 backdrop-blur-xs text-white text-[9px] font-mono font-medium px-2 py-0.5 rounded border border-white/10">
                            {c.software}
                          </div>
                          <div className="absolute top-2.5 right-2.5 bg-emerald-600 text-white text-[9px] font-mono font-medium px-2 py-0.5 rounded shadow-xs">
                            {c.students} Learners
                          </div>
                        </div>

                        {/* Course Content */}
                        <div className="p-3.5 sm:p-4">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-heading font-bold text-zinc-950 text-base">{c.title}</h3>
                            <span className="text-[10px] font-mono font-semibold text-zinc-700 bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200">{formatPrice(c.originalPrice)} Val</span>
                          </div>
                          <p className="text-xs text-zinc-600 mb-2.5 line-clamp-2 leading-relaxed">{c.description}</p>

                          <div className="space-y-1 border-t border-zinc-100 pt-2">
                            {c.learningPoints.map((pt, pIdx) => (
                              <div key={pIdx} className="flex items-start gap-1.5 text-[11px] text-zinc-700">
                                <CheckCircle size={12} className="text-zinc-900 shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="p-3.5 pt-0">
                        <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-1.5 text-center text-[10px] font-mono text-zinc-700 flex items-center justify-center gap-1.5">
                          <CheckCircle2 size={12} className="text-emerald-600" />
                          <span>Full Lifetime Access Included in {formatPrice(FRONT_END_PRICE)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            <Pattern />

            {/* ═══ 6 FREE BONUSES ═══ */}
            <section className="screen-line-before screen-line-after border-x border-grid py-8 sm:py-12 bg-zinc-50/50">
              <div className="px-3 sm:px-4">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-zinc-950 text-white rounded-full text-[10px] sm:text-xs font-mono uppercase tracking-wider mb-1.5">
                    <Gift size={13} /> $1,426+ WORTH BONUSES FREE TODAY
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-950">
                    Unlock 6 Exclusive Super-Bonuses
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-6">
                  {FREE_BONUSES.map((b) => (
                    <div key={b.id} className="bg-white border border-zinc-200 rounded-xl p-4 hover:border-zinc-400 transition-colors duration-150 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-2xl">{b.icon}</span>
                          <div className="text-right">
                            <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-zinc-100 text-zinc-800 px-2 py-0.5 rounded border border-zinc-200 block mb-0.5">{b.badge}</span>
                            <span className="text-[11px] font-mono text-zinc-400 line-through">{b.worth}</span>
                            <span className="text-xs font-mono font-bold text-emerald-600 ml-1">FREE</span>
                          </div>
                        </div>

                        <h3 className="font-heading font-bold text-zinc-950 text-sm sm:text-base mb-1">{b.title}</h3>
                        <p className="text-xs text-zinc-600 leading-relaxed mb-3">{b.desc}</p>
                      </div>

                      <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-1.5 text-center text-xs font-mono text-zinc-700 flex items-center justify-center gap-1">
                        <span className="highlight-green font-bold text-[11px]">✓ Included Free Today</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mid Page CTA Box */}
                <div className="max-w-xl mx-auto">
                  <CtaWithTimer
                    timeLeft={timeLeft}
                    onClick={openPaymentModal}
                    variant="white"
                    title="START EARNING + 6 FREE BONUSES"
                  />
                </div>
              </div>
            </section>

            <Pattern />

            {/* ═══ FAQ SECTION ═══ */}
            <section className="screen-line-before screen-line-after border-x border-grid py-8 sm:py-12 bg-zinc-50/50">
              <div className="max-w-3xl mx-auto px-3 sm:px-4">
                <div className="text-center mb-6">
                  <span className="text-[10px] sm:text-xs font-mono font-medium text-zinc-700 bg-zinc-200/80 px-3 py-0.5 rounded-full">
                    ❓ Frequently asked questions
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-950 mt-2">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="space-y-2">
                  {FAQ_ITEMS_LANDING.map((faq, i) => (
                    <div
                      key={i}
                      className="bg-white border border-zinc-200 rounded-xl overflow-hidden transition-colors duration-150"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                        className="w-full flex items-center justify-between p-3.5 sm:p-4 text-left font-heading font-semibold text-zinc-950 text-sm sm:text-base gap-3 cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown size={16} className={`text-zinc-400 shrink-0 transition-transform duration-200 ${openFaqIndex === i ? 'rotate-180 text-zinc-950' : ''}`} />
                      </button>
                      {openFaqIndex === i && (
                        <div className="px-3.5 sm:px-4 pb-3.5 text-zinc-600 text-xs sm:text-sm leading-relaxed border-t border-zinc-100 pt-2">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </main>

          <Pattern />

          {/* ═══ FOOTER ═══ */}
          <footer className="screen-line-before border-x border-grid py-8 pb-28 px-4 text-center text-xs bg-white text-zinc-500">
            <div className="max-w-3xl mx-auto flex flex-col items-center gap-2.5">
              <Logo />
              <p className="text-zinc-500 text-[11px] mt-1">
                © 2026 Avada Design. All rights reserved. Helping 50,000+ designers worldwide succeed.
              </p>
              <div className="flex justify-center gap-3 text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                <span>7-Day Money-Back Guarantee</span>
                <span>•</span>
                <a href="https://wa.me/918545015333" target="_blank" rel="noreferrer" className="hover:text-zinc-900 transition-colors">24/7 WhatsApp Support</a>
              </div>
            </div>
          </footer>

        </div>
      </div>

      {/* ═══ WHATSAPP FLOATING BUTTON ═══ */}
      <a
        href="https://wa.me/918545015333?text=Hi%20Avada%20Team%2C%20I%20have%20a%20question%20about%20the%20SketchUp%20%2B%20V-Ray%20%2B%20D5%20Render%20Bundle"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Support"
        className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] right-3.5 z-[75] flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-mono font-medium px-3 py-2 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-transform duration-150"
        style={{ boxShadow: '0 4px 16px rgba(37,211,102,0.35)' }}
      >
        <MessageCircle size={16} className="fill-white" />
        <span className="hidden sm:inline">WhatsApp Help</span>
      </a>

      {/* ═══ STICKY BOTTOM BAR ═══ */}
      <div className="fixed bottom-0 left-0 right-0 z-[70] bg-white/95 backdrop-blur-md border-t border-zinc-200 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] translate-y-0">
        <div className="max-w-4xl mx-auto px-3.5 py-2 flex items-center justify-between gap-3">

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-heading font-extrabold text-zinc-950">{formatPrice(FRONT_END_PRICE)}</span>
              <span className="inline-flex items-center gap-1 font-mono font-bold text-[11px] sm:text-xs bg-red-50 text-red-600 border border-red-200/80 px-2 py-0.5 rounded-md shadow-2xs">
                <span>⏱</span>
                <span>{formatTime(timeLeft.h)}:{formatTime(timeLeft.m)}:{formatTime(timeLeft.s)}</span>
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-zinc-600 font-medium whitespace-nowrap mt-0.5">
              <span className="size-1.5 rounded-full bg-red-500 animate-pulse shrink-0" />
              <span className="font-bold text-red-700">Limited Time Offer</span>
              <span className="text-zinc-300">•</span>
              <span className="text-zinc-700">Ends {getSameDayDate()}</span>
            </div>
          </div>

          <button
            onClick={openPaymentModal}
            className="btn-3d py-2.5 px-4 sm:px-6 text-xs sm:text-sm font-heading font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0 select-none"
            style={{ borderBottomWidth: '4px' }}
          >
            <RotatingCtaLabel />
            <Download size={15} className="shrink-0 stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* ═══ EXIT-INTENT MODAL ═══ */}
      {showExitModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-[fadeIn_0.2s_ease]">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-5 sm:p-6 text-center border border-zinc-200 overflow-hidden">
            <button
              onClick={() => setShowExitModal(false)}
              className="absolute top-3 right-3 size-7 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 transition-colors cursor-pointer"
            >
              <X size={15} />
            </button>

            <span className="bg-zinc-100 text-zinc-800 text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-zinc-200">
              Special offer active
            </span>

            <h3 className="text-lg sm:text-xl font-heading font-bold text-zinc-950 mt-2 mb-1.5">
              Wait! Don't Miss This {formatPrice(FRONT_END_PRICE)} Offer!
            </h3>

            <p className="text-zinc-600 text-xs leading-relaxed mb-3.5">
              Over <strong>50,000+ designers</strong> are already building paid 3D design skills with SketchUp, V-Ray &amp; D5 Render AI. If you leave now, the price returns to <strong>{formatPrice(FRONT_END_ORIGINAL_PRICE)}</strong>!
            </p>

            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 mb-3.5 text-left text-xs text-zinc-700 space-y-1 font-medium">
              <div className="flex items-center gap-2 text-zinc-900">
                <CheckCircle size={13} className="text-zinc-900 shrink-0" />
                <span>Instant Access in 60 Seconds</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-900">
                <CheckCircle size={13} className="text-zinc-900 shrink-0" />
                <span>24/7 Dedicated WhatsApp Support Team</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-900">
                <CheckCircle size={13} className="text-zinc-900 shrink-0" />
                <span>7-Day 100% Money-Back Guarantee</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  setShowExitModal(false);
                  openPaymentModal();
                }}
                className="btn-premium animate-pulse-slow w-full py-3 rounded-full font-heading font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Zap size={14} className="fill-white" />
                <span>Lock My {formatPrice(FRONT_END_PRICE)} Access Now</span>
              </button>

              <button
                onClick={() => setShowExitModal(false)}
                className="text-[11px] text-zinc-400 hover:text-zinc-600 py-0.5 transition-colors font-mono cursor-pointer"
              >
                No thanks, I will pay {formatPrice(FRONT_END_ORIGINAL_PRICE)} later
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default LandingPage;
