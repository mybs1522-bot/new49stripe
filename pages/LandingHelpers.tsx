import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ShieldCheck, Zap, CheckCircle, Users, X, Heart, ChevronLeft, ChevronRight } from 'lucide-react';

export const getDriveUrl = (id: string) => `https://drive.google.com/thumbnail?id=${id}&sz=w1600`;

export const RAW_JOINERS = [
  { name: "Emma R.", city: "New York", time: "2 min ago" },
  { name: "Daniel C.", city: "Toronto", time: "5 min ago" },
  { name: "Olivia B.", city: "Sydney", time: "8 min ago" },
  { name: "Marco R.", city: "Milan", time: "12 min ago" },
  { name: "Sophie L.", city: "London", time: "15 min ago" },
  { name: "James C.", city: "Chicago", time: "18 min ago" },
  { name: "Sarah K.", city: "Berlin", time: "22 min ago" },
  { name: "Ryan M.", city: "Dubai", time: "25 min ago" },
  { name: "Chloe P.", city: "Singapore", time: "30 min ago" },
  { name: "Alex D.", city: "Barcelona", time: "33 min ago" },
];

export const PROBLEM_POINTS = [
  { emoji: "⏰", text: "Spending days on a single 3D view because you don't know SketchUp, V-Ray, or D5 Render — and clients keep asking for revisions?" },
  { emoji: "😰", text: "Feeling overwhelmed by the sheer number of tools studios expect you to know — modeling, rendering, AI — where do you even start?" },
  { emoji: "🤖", text: "Watching AI generate stunning renders in seconds and worrying your traditional skills will become obsolete before you catch up?" }
];

export const TRANSFORMATION_STORIES = [
  { name: "Emma R.", role: "Freelance Designer", before: "Struggling alone with YouTube tutorials for months. Her SketchUp models looked amateur, V-Ray kept crashing, and clients wouldn't pay more than $200.", after: "Mastered the full SketchUp → V-Ray → D5 Render AI pipeline with 24/7 team support. Now charges $3,500+ per room and delivers in 48 hours instead of 2 weeks.", emoji: "✨" },
  { name: "Daniel C.", role: "Architecture Student", before: "Terrified of AI replacing his future job. College taught outdated software. Had no rendering skills and zero portfolio pieces worth showing.", after: "We walked him through the entire design-to-render workflow. He now uses SketchUp for modeling, V-Ray for stills, and D5 AI for real-time client presentations. Just landed a dream internship.", emoji: "🎓" }
];

export const PAGE_PREVIEWS_ROW1 = [
  '/renders/RENDER-1.webp', '/renders/RENDER-2.webp', '/renders/RENDER-3.webp',
  '/renders/RENDER-4.webp', '/renders/RENDER-5.webp', '/renders/RENDER-6.webp',
  '/renders/RENDER-7.webp', '/renders/RENDER-8.webp', '/renders/RENDER-9.webp',
  '/renders/RENDER-10.webp', '/renders/RENDER-11.webp', '/renders/RENDER-12.webp',
  '/renders/RENDER-13.webp',
];
export const PAGE_PREVIEWS_ROW2 = [
  '/renders/RENDER-14.webp', '/renders/RENDER-15.webp', '/renders/RENDER-16.webp',
  '/renders/RENDER-17.webp', '/renders/RENDER-18.webp', '/renders/RENDER-19.webp',
  '/renders/RENDER-20.webp', '/renders/RENDER-21.webp', '/renders/RENDER-22.webp',
  '/renders/RENDER-23.webp', '/renders/RENDER-24.webp', '/renders/RENDER-25.webp',
];

export const FEAR_STATS = [
  { stat: '82%', label: 'of visualization jobs now require rendering skills alongside 3D modeling. SketchUp alone isn\'t enough.', icon: '📉' },
  { stat: '10x', label: 'faster output when you use the SketchUp + V-Ray + D5 Render AI pipeline together.', icon: '🚀' },
  { stat: '24/7', label: 'Team support. We guide you through every installation, render, and software question personally.', icon: '🤝' },
  { stat: '15 Days', label: 'From opening SketchUp for the first time to creating portfolio-ready photorealistic renders.', icon: '⏳' },
];

/* ─── LOGO ─── */
export const Logo = () => (
  <div className="flex flex-col items-center text-center cursor-pointer group" onClick={() => window.location.href = '/'}>
    <span className="font-display font-bold text-lg tracking-tight leading-none text-slate-900 whitespace-nowrap">Avada</span>
    <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-orange-500 whitespace-nowrap mt-1">Design</span>
  </div>
);

/* ─── FLIP CLOCK ─── */
const FlipDigit = ({ value }: { value: string }) => (
  <div className="flip-digit-wrapper"><div className="flip-digit"><span>{value}</span></div></div>
);

/* ─── CTA WIDGET ─── */
export const CallToActionWidget = ({ timeLeft, onClick, headline, subtext }: { timeLeft: { h: number; m: number; s: number }; onClick: () => void; headline?: string; subtext?: string }) => {
  const f = (v: number) => v.toString().padStart(2, '0');
  const h = f(timeLeft.h), m = f(timeLeft.m), s = f(timeLeft.s);
  return (
    <div className="relative py-12 md:py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="max-w-2xl mx-auto relative z-10 text-center">
        {headline && <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2 tracking-tight">{headline}</h3>}
        {subtext && <p className="text-zinc-400 text-sm mb-6">{subtext}</p>}
        {!headline && <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-6">🚨 TIMER IS TICKING. DON'T MISS THIS.</p>}
        <div className="flex items-center justify-center gap-1 md:gap-2 mb-6">
          <div className="flip-clock-group"><div className="flex gap-1"><FlipDigit value={h[0]} /><FlipDigit value={h[1]} /></div><span className="flip-clock-label">HRS</span></div>
          <span className="text-xl md:text-3xl font-bold text-zinc-600 -mt-4">:</span>
          <div className="flip-clock-group"><div className="flex gap-1"><FlipDigit value={m[0]} /><FlipDigit value={m[1]} /></div><span className="flip-clock-label">MIN</span></div>
          <span className="text-xl md:text-3xl font-bold text-zinc-600 -mt-4">:</span>
          <div className="flip-clock-group"><div className="flex gap-1"><FlipDigit value={s[0]} /><FlipDigit value={s[1]} /></div><span className="flip-clock-label">SEC</span></div>
        </div>
        <div className="mb-6">
          <p className="text-red-400 font-semibold text-sm mt-2">SketchUp + V-Ray + D5 Render + AI — All 4 Courses</p>
        </div>
        <div className="w-full max-w-md mx-auto">
          <button onClick={onClick} className="cta-primary w-full text-white px-8 py-4 md:py-5 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 group hover:scale-[1.03] active:scale-[0.98] premium-stroke" style={{ background: 'linear-gradient(135deg, #f7a440 0%, #f7931e 100%)', boxShadow: '0 6px 20px -4px rgba(247,164,68,0.5), 0 12px 40px -8px rgba(247,147,30,0.25)', border: '1px solid rgba(255,255,255,0.15)' }}>
            <span className="text-lg md:text-xl font-display font-bold uppercase tracking-widest relative z-10">Get Instant Access Now</span>
            <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="mt-4 flex items-center justify-center gap-4 md:gap-8 text-[9px] md:text-[11px] font-medium uppercase tracking-[0.15em] text-zinc-500">
          <div className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-orange-500" /> 7-Day Money-Back</div>
          <div className="w-[1px] h-3 bg-zinc-500"></div>
          <div className="flex items-center gap-1.5"><Zap size={14} className="text-orange-500" /> Instant Access</div>
          <div className="w-[1px] h-3 bg-zinc-500 hidden sm:block"></div>
          <div className="hidden sm:flex items-center gap-1.5"><Users size={14} className="text-orange-500" /> Free Software Included</div>
        </div>
      </div>
    </div>
  );
};

/* ─── SOCIAL PROOF TOAST ─── */
export const SocialProofToast: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const show = () => { setVisible(true); setTimeout(() => { setVisible(false); setTimeout(() => setIdx(p => (p + 1) % RAW_JOINERS.length), 400); }, 2500); };
    const t1 = setTimeout(show, 8000);
    const t2 = setInterval(show, 22000);
    return () => { clearTimeout(t1); clearInterval(t2); };
  }, []);
  const j = RAW_JOINERS[idx];
  return (
    <div className={`fixed bottom-20 left-3 z-[70] transition-all duration-400 ${visible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}>
      <div className="bg-white/95 backdrop-blur-xl border border-slate-100 rounded-full px-3 py-1.5 shadow-md flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0"></span>
        <p className="text-[11px] font-medium text-slate-600 whitespace-nowrap"><span className="font-bold text-slate-800">{j.name}</span> from {j.city} just enrolled</p>
      </div>
    </div>
  );
};

/* ─── CONSTANTS ─── */
export const VALUE_STACK_ITEMS = [
  { name: 'SketchUp 3D Modeling — Complete Course', value: 'Included' },
  { name: 'V-Ray Photo-Realism Masterclass', value: 'Included' },
  { name: 'D5 Real-Time AI Rendering Course', value: 'Included' },
  { name: '10,000+ Premium Texture Library', value: 'Included' },
  { name: '2,000+ Drag-and-Drop 3D Models', value: 'Included' },
  { name: 'Software Installation Hub', value: 'Included' },
  { name: '24/7 Team Access & Portfolio Review', value: 'Included' },
  { name: 'Certified Digital Diploma', value: 'Included' },
];

export const TESTIMONIALS_LANDING = [
  { name: 'Emma R.', role: 'Freelance Designer', location: 'Los Angeles, USA', content: 'I went from zero SketchUp knowledge to delivering photorealistic V-Ray renders in 3 weeks. The 24/7 support team patiently walked me through every crash and weird shadow. Now I use D5 Render AI and feel completely secure in my career.' },
  { name: 'James C.', role: 'Senior Architect', location: 'New York, USA', content: 'Having SketchUp, V-Ray, and D5 Render in one bundle is genius. My studio now uses the full pipeline to generate gorgeous client presentations in minutes. Best $27 our firm ever invested.' },
  { name: 'Sophie L.', role: '3D Visualizer', location: 'London, UK', content: 'The step-by-step guidance from SketchUp modeling to final V-Ray render is incredible. The D5 Render course lets me make real-time changes during client meetings. Complete game-changer.' },
  { name: 'Daniel C.', role: 'Architecture Student', location: 'Toronto, Canada', content: 'College taught me outdated software. This bundle gave me SketchUp + two rendering engines in two weeks. I started freelancing before graduation and now earn more than some employed architects.' },
  { name: 'Olivia B.', role: 'Interior Designer', location: 'Sydney, Australia', content: 'To have someone look at your screen and say "press this button" saves weeks of frustration. The SketchUp course builds the model, V-Ray makes it stunning, D5 makes it instant. All for $27.' },
  { name: 'Marco R.', role: 'Landscape Architect', location: 'Milan, Italy', content: 'D5 Render combined with V-Ray is just magical. I model in SketchUp, do beauty shots in V-Ray, and use D5 for real-time client walkthroughs. It took away all my anxiety about falling behind.' },
  { name: 'Sarah K.', role: 'Studio Owner', location: 'Berlin, Germany', content: 'My team of 4 now works with zero stress because we integrated the SketchUp → V-Ray → D5 pipeline. No more late nights before client meetings. We deliver faster, charge more.' },
  { name: 'Ryan M.', role: 'Freelance Visualizer', location: 'Dubai, UAE', content: 'I almost quit 3D entirely because I couldn\'t connect the dots between modeling and rendering. This bundle connected everything. SketchUp for structure, V-Ray for polish, D5 AI for speed.' },
  { name: 'Chloe P.', role: 'Design Student', location: 'Singapore', content: 'Started from absolute zero. Didn\'t even know what SketchUp was. 15 days later, my portfolio had photorealistic renders from V-Ray and real-time walkthroughs from D5 that landed me a paid studio gig.' },
  { name: 'Alex D.', role: 'Architect & Educator', location: 'Barcelona, Spain', content: 'Universities don\'t teach this pipeline. SketchUp + V-Ray + D5 Render AI is the modern standard. I recommend this $27 bundle to all my students — it\'s more practical than their entire semester.' },
];

export const FAQ_ITEMS_LANDING = [
  { question: "What exactly do I get?", answer: "You get 4 complete courses: SketchUp Pro (3D modeling), V-Ray Photorealism (magazine-quality renders), D5 Render AI (real-time AI rendering), and AI for Designers (how to use AI correctly to speed up every step of a design project). Plus 10,000+ textures, 2,000+ 3D models, all software download links, a certified diploma, and 24/7 team support. Lifetime access, one-time payment. AutoCAD is available as an optional add-on at checkout." },
  { question: "How is AI used in the course?", answer: "AI is built into every step of the workflow: mood boards and design options at the concept stage, sketch-to-model starts in SketchUp, AI lighting, denoising and upscaling in V-Ray and D5, and live mood and material swaps when you present to clients. We also show where AI goes wrong, so you use it to save time without losing real dimensions, materials or the client's brief." },
  { question: "I'm a complete beginner — is this for me?", answer: "Absolutely! SketchUp builds up to full 3D interiors, and V-Ray and D5 Render follow the same beginner-friendly approach. Our 24/7 support team is always a WhatsApp message away whenever you feel stuck." },
  { question: "Why is it so cheap? What's the catch?", answer: "No catch. We believe high-quality design education shouldn't cost $300+. We've served 50,000+ students at this price point and it works — low price, high volume, massive impact. You get the same content other platforms charge hundreds for." },
  { question: "Do I need to buy expensive software?", answer: "Not at all. We provide links to official free or student versions of SketchUp, V-Ray, and D5 Render. You won't spend a single extra dollar on software licenses." },
  { question: "Will this actually help me get clients or a job?", answer: "Yes. The #1 reason designers struggle to land clients is they can't produce professional photorealistic renders. This bundle teaches you the full pipeline — SketchUp to model, V-Ray for beauty shots, D5 AI for real-time presentations. Designers with these skills charge $2,000–$5,000 per project." },
  { question: "How long does it take to finish all 4 courses?", answer: "Most students complete the full pipeline in 2–3 weeks at 1–2 hours per day. SketchUp takes about 5 days, V-Ray about 4, and D5 Render about 3. By day 15, you'll have portfolio-ready renders." },
  { question: "What if it's not for me?", answer: "We offer a 100% money-back guarantee within 7 days. If you feel it's not a good fit, just message us and we'll refund you immediately — no questions asked. Zero risk." },
];

export const INCOME_TIERS = [
  { label: 'Single Render Charge', before: 'Can\'t render at all', after: 'Confidently quoting $200+', icon: '🖼️' },
  { label: 'Interior Design Project', before: 'Rejected for poor visuals', after: 'Winning $2,000–$5,000 contracts', icon: '🏠' },
  { label: 'Time to Finish a Room', before: '3 Frustrating Nights', after: '2 Hours with D5 Render AI', icon: '⏱️' },
  { label: 'Your Career Confidence', before: 'Anxious & Overwhelmed', after: 'In-Demand Professional', icon: '🌟' },
];

export const COURSES_LANDING = [
  {
    id: '3', title: 'SketchUp 3D', software: 'SketchUp', students: '55k',
    description: 'Build stunning 3D models from scratch — walls, furniture, kitchens, bathrooms. The foundation of every great render starts here.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1wl6by5AO5MiPeoYsZ8F6Zi5AJahoeTQo',
    learningPoints: ['Build complete 3D interiors from a blank canvas', 'Apply textures, materials & furniture with confidence', 'Export professional scenes ready for V-Ray & D5 Render'],
    workflowImpact: 'See your imagination come to life in 3D — no experience needed.'
  },
  {
    id: '5', title: 'V-Ray Realism', software: 'V-Ray', students: '48k',
    description: 'Transform your SketchUp models into jaw-dropping photorealistic images. The industry standard for beauty shots that close deals.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1aHEt_z78tYD_0Cn66DiduAnhwn-o8El8',
    learningPoints: ['Master realistic sunlight, night lighting & shadows', 'Create materials that look like real wood, glass & stone', 'Produce magazine-quality images that sell projects'],
    workflowImpact: 'Watch clients gasp when they see their future home in photorealistic detail.'
  },
  {
    id: '7', title: 'D5 Render AI', software: 'D5 Render', students: '19k',
    description: 'AI-powered real-time rendering. See your changes instantly. Generate 4K images in seconds. The future of architectural visualization.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1vbV4j6K9sgzbbZ7qlRdgqPTXWiHBPLsr',
    learningPoints: ['Real-time rendering — see changes as you make them', 'AI-assisted lighting, materials & scene composition', 'Create cinematic 4K images & video walkthroughs in seconds'],
    workflowImpact: 'Make live design changes while the client watches — mind blown every time.'
  },
];

/* ─── PATTERN DIVIDER ─── */
export const Pattern = ({ className = '' }: { className?: string }) => (
  <div className={`crosshatch-pattern ${className}`} />
);

/* ─── WHO IS THIS FOR (GLOBAL / USD) ─── */
export const WHO_IS_THIS_FOR = [
  {
    icon: "🎓",
    role: "Architecture & Design Students",
    badge: "College to Job Ready",
    desc: "Build a job-ready 4K 3D portfolio with SketchUp, V-Ray & D5 Render AI and land top studio roles."
  },
  {
    icon: "🛋️",
    role: "Interior Designers & Freelancers",
    badge: "Close Clients 10x Faster",
    desc: "Stop outsourcing 3D work. Present walk-in concepts and charge $2,000–$5,000+ per project."
  },
  {
    icon: "🏗️",
    role: "Builders, Contractors & Engineers",
    badge: "Prevent Site Errors",
    desc: "Show clients exact photorealistic 3D views before laying a single brick or ordering materials."
  },
  {
    icon: "🚀",
    role: "Complete Beginners (Zero Experience)",
    badge: "Day 1 Step-by-Step",
    desc: "Start from complete scratch. No design background or prior 3D experience needed."
  }
];

/* ─── 6 FREE BONUSES (GLOBAL / USD) ─── */
export const FREE_BONUSES = [
  {
    id: "b1",
    title: "2,000+ Drag-and-Drop 3D Models Library",
    worth: "$199",
    desc: "Ready-to-use Modular Kitchens, Wardrobes, Luxury Italian Sofas, Master Beds & Ceiling Light Fixtures. Drag & drop directly into SketchUp.",
    icon: "🛋️",
    badge: "MOST POPULAR"
  },
  {
    id: "b2",
    title: "10,000+ Ultra HD 4K PBR Materials & Textures",
    worth: "$99",
    desc: "Italian Statuario Marble, Teak & Walnut Wood, Fluted Charcoal Panels, Fabric Textures, Terrazzo & Gold Brass Accents in 4K resolution.",
    icon: "🎨",
    badge: "FREE TODAY"
  },
  {
    id: "b3",
    title: "3 Freelance Interior Design Projects",
    worth: "$1,000",
    desc: "Real-world freelance interior design projects to gather practical experience and build a client-ready portfolio with confidence.",
    icon: "📋",
    badge: "HIGH EARNING"
  },
  {
    id: "b4",
    title: "All Software Download & Installation Hub",
    worth: "$79",
    desc: "Official free/student edition download links and step-by-step setup guides for SketchUp, V-Ray, and D5 Render AI — zero extra cost.",
    icon: "⚡",
    badge: "AI POWER"
  },
  {
    id: "b5",
    title: "Certified Digital Diploma & Skill Certificate",
    worth: "$49",
    desc: "Shareable skill credential to boost your LinkedIn profile, resume, and studio portfolio to impress clients and recruiters.",
    icon: "📜",
    badge: "CAREER BOOSTER"
  },
  {
    id: "b6",
    title: "24/7 Dedicated WhatsApp Support & Reviews",
    worth: "Priceless",
    desc: "Stuck on software installation? Render crashing? Message our expert tech team on WhatsApp anytime for prompt, friendly resolution.",
    icon: "💬",
    badge: "LIFETIME VIP"
  }
];

/* ─── SOCIAL PLATFORM ICONS ─── */
export const InstagramIcon = ({ className = "size-3.5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export const FacebookIcon = ({ className = "size-3.5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export const XIcon = ({ className = "size-3" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export const SOCIAL_COMMENTS = [
  {
    name: "Emma R.",
    handle: "@emma.interiors",
    platform: "instagram" as const,
    gradient: "from-purple-500 via-pink-500 to-orange-400",
    comment: "The D5 real-time walkthrough workflow saved me 20+ hours on my first villa project. Client approved on the spot 🔥",
    time: "2h ago",
    likes: 54,
    verified: true
  },
  {
    name: "Daniel C.",
    handle: "@daniel_arch",
    platform: "x" as const,
    gradient: "from-zinc-700 to-zinc-950",
    comment: "Went from zero SketchUp knowledge to delivering photorealistic V-Ray renders in 2 weeks. Best $27 I have ever spent.",
    time: "4h ago",
    likes: 41,
    verified: true
  },
  {
    name: "Olivia B.",
    handle: "@olivia.design",
    platform: "facebook" as const,
    gradient: "from-blue-600 to-indigo-600",
    comment: "The 10,000+ 4K textures and 2,000+ 3D models alone are worth way more than the bundle price. Super clean workflow!",
    time: "5h ago",
    likes: 68,
    verified: true
  },
  {
    name: "Marco R.",
    handle: "@marco.3d",
    platform: "instagram" as const,
    gradient: "from-amber-500 to-rose-500",
    comment: "I model in SketchUp, do beauty shots in V-Ray, and use D5 AI for live client meetings. Completely changed my studio.",
    time: "8h ago",
    likes: 37,
    verified: true
  },
  {
    name: "Sophie L.",
    handle: "@sophie_viz",
    platform: "x" as const,
    gradient: "from-emerald-600 to-teal-800",
    comment: "24/7 WhatsApp support actually helped me fix my V-Ray lighting setup at midnight before a client presentation!",
    time: "1d ago",
    likes: 92,
    verified: true
  },
  {
    name: "James C.",
    handle: "@james.studio",
    platform: "facebook" as const,
    gradient: "from-sky-500 to-blue-700",
    comment: "Our architecture team adopted this exact SketchUp + V-Ray + D5 pipeline. Proposals now take hours instead of days.",
    time: "1d ago",
    likes: 49,
    verified: true
  }
];

export const SocialCommentsSlider: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const touchStartXRef = useRef<number | null>(null);
  const currentDragRef = useRef<number>(0);
  const resumeTimerRef = useRef<any>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsPaused(true);
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartXRef.current !== null) {
      const diff = e.touches[0].clientX - touchStartXRef.current;
      currentDragRef.current = diff;
      setDragOffset(diff);
    }
  };

  const handleTouchEnd = () => {
    touchStartXRef.current = null;
    resumeTimerRef.current = setTimeout(() => {
      setDragOffset(0);
      currentDragRef.current = 0;
      setIsPaused(false);
    }, 1600);
  };

  const nudge = (direction: 'left' | 'right') => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsPaused(true);
    const shift = direction === 'left' ? -280 : 280;
    setDragOffset(prev => prev + shift);
    resumeTimerRef.current = setTimeout(() => {
      setDragOffset(0);
      setIsPaused(false);
    }, 2500);
  };

  return (
    <div className="w-full overflow-hidden select-none">
      <div className="flex items-center justify-center gap-2 mb-3 px-3 text-center">
        <button
          type="button"
          onClick={() => nudge('right')}
          className="size-8 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 flex items-center justify-center transition-transform active:scale-90 shadow-2xs cursor-pointer"
          aria-label="Previous review"
          title="Previous"
        >
          <ChevronLeft className="size-3.5" />
        </button>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[13px] font-semibold text-slate-800">
          <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Students Write</span>
          <span className="text-zinc-300">•</span>
          <span className="inline-flex items-center gap-1.5 text-zinc-500">
            <InstagramIcon className="size-3 text-[#E1306C]" />
            <XIcon className="size-2.5 text-zinc-900" />
            <FacebookIcon className="size-3 text-[#1877F2]" />
          </span>
        </span>

        <button
          type="button"
          onClick={() => nudge('left')}
          className="size-8 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 flex items-center justify-center transition-transform active:scale-90 shadow-2xs cursor-pointer"
          aria-label="Next review"
          title="Next"
        >
          <ChevronRight className="size-3.5" />
        </button>
      </div>

      <div
        className="relative w-full overflow-hidden touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-slate-50 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-white to-transparent z-10" />

        <div
          className="flex gap-3 animate-scroll-left hover:pause w-max py-1.5 px-2 transition-transform duration-200 ease-out"
          style={{
            animationPlayState: isPaused ? 'paused' : 'running',
            transform: dragOffset !== 0 ? `translate3d(${dragOffset}px, 0, 0)` : undefined,
          }}
        >
          {[...SOCIAL_COMMENTS, ...SOCIAL_COMMENTS].map((item, idx) => (
            <div
              key={idx}
              className="w-[290px] sm:w-[320px] shrink-0 bg-white border border-slate-200 rounded-3xl p-4 hover:shadow-xs hover:border-zinc-300 text-left flex flex-col justify-between"
              style={{ contain: 'content' }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className={`size-9 rounded-full bg-gradient-to-tr ${item.gradient} text-white flex items-center justify-center font-bold text-[14px] shrink-0 shadow-2xs`}>
                      {item.name.charAt(0)}
                    </div>
                    <div className="min-w-0 leading-tight">
                      <div className="flex items-center gap-1">
                        <span className="text-[14px] font-bold text-slate-950 truncate">{item.name}</span>
                        {item.verified && (
                          <span className="text-blue-500 text-[12px] leading-none" title="Verified Designer">✓</span>
                        )}
                      </div>
                      <span className="text-[12.5px] text-slate-500 block truncate">{item.handle}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[12px] text-slate-500">{item.time}</span>
                    <span className="shrink-0">
                      {item.platform === 'instagram' && <InstagramIcon className="size-3.5 text-[#E1306C]" />}
                      {item.platform === 'facebook' && <FacebookIcon className="size-3.5 text-[#1877F2]" />}
                      {item.platform === 'x' && <XIcon className="size-3 text-zinc-900" />}
                    </span>
                  </div>
                </div>
                <p className="text-[14.5px] text-slate-700 leading-relaxed line-clamp-4 mt-1">
                  {item.comment}
                </p>
              </div>

              <div className="flex items-center justify-between text-[12.5px] text-slate-500 mt-3 pt-2 border-t border-slate-100">
                <span className="text-emerald-700 font-semibold">✓ Enrolled Student</span>
                <span className="flex items-center gap-1 text-zinc-500">
                  <Heart size={13} className="fill-red-500 text-red-500" />
                  <span>{item.likes}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
