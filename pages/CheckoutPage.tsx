import React, { useState, useEffect } from "react";
import { FRONT_END_COURSES, FRONT_END_PRICE, FRONT_END_ORIGINAL_PRICE, AUTOCAD_ADDON_PRICE, AUTOCAD_ADDON_ORIGINAL_PRICE } from "../constants";
import { Sparkles, Timer, CheckCircle2, Download, Mail, Lock, Check, X, ArrowLeft, FileText } from "lucide-react";
import ModernPaymentForm from "../components/ui/modern-payment-form";
import { useNavigate } from "react-router-dom";
import { sendStageEmail } from "../services/email";
import { useCurrency } from "../contexts/CurrencyContext";
import { trackMeta } from "../lib/meta";

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const [timeLeft, setTimeLeft] = useState({ h: 1, m: 19, s: 59 });
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [studentCount, setStudentCount] = useState(52480);
  const [autocadAddon, setAutocadAddon] = useState(false);

  const totalPrice = autocadAddon ? FRONT_END_PRICE + AUTOCAD_ADDON_PRICE : FRONT_END_PRICE;

  useEffect(() => { const t = setInterval(() => setStudentCount(c => c + 1), 4000); return () => clearInterval(t); }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    trackMeta("ViewContent", { content_name: "Avada Checkout", value: FRONT_END_PRICE, currency: "USD" });
  }, []);

  useEffect(() => {
    const calc = () => {
      const D = (2 * 3600 + 23 * 60 + 49) * 1000, r = D - (Date.now() % D);
      setTimeLeft({ h: Math.floor((r / 3600000) % 24), m: Math.floor((r / 60000) % 60), s: Math.floor((r / 1000) % 60) });
    };
    const t = setInterval(calc, 1000); calc();
    return () => clearInterval(t);
  }, []);

  const f = (v: number) => v.toString().padStart(2, "0");

  const handleSuccess = (customerId?: string, paymentMethodId?: string, paymentIntentId?: string) => {
    console.log('[CheckoutPage] Payment succeeded. customerId:', customerId, 'paymentMethodId:', paymentMethodId, 'paymentIntentId:', paymentIntentId);
    sendStageEmail(email, 'render');
    navigate("/onetime", { state: { customerId, paymentMethodId, paymentIntentId, email, purchased: autocadAddon ? ['render', 'autocad'] : ['render'] } });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-start py-6 px-4">
      <style>{`.checkout-card{animation:fadeIn 0.3s ease-out}@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div className="w-full max-w-md mb-3">
        <button onClick={() => navigate("/")} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 transition-colors font-medium">
          <ArrowLeft size={14} /> Back to home
        </button>
        <h1 className="text-3xl font-display font-black text-gray-900 mt-3 text-center">Checkout</h1>
      </div>

      <div className="inline-flex items-center gap-2 bg-white rounded-full px-5 py-2.5 shadow-md border border-gray-200 mb-4">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0" />
        <span className="text-sm font-bold text-gray-900">{studentCount.toLocaleString()}</span>
        <span className="text-xs text-gray-500">students already enrolled</span>
      </div>

      <div className="flex flex-col items-center mb-4">
        <div className="w-40 aspect-square rounded-xl overflow-hidden shadow-md">
          <video
            src="https://d38b044pevnwc9.cloudfront.net/promeAI/landing/func-video/blender.mp4"
            autoPlay loop muted playsInline
            className="w-full h-full object-cover"
          />
        </div>
        <p className="text-xs font-semibold text-gray-600 mt-2 text-center max-w-[200px]">🎨 SketchUp + V-Ray + D5 Render + AI Bundle</p>
      </div>

      <div className="checkout-card w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-black text-white px-6 py-5">
          <div className="flex items-center mb-1">
            <div className="inline-flex items-center gap-1.5 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              <Sparkles size={11} /> 4 Courses · AI in Every Step
            </div>
          </div>
          <h3 className="text-xl font-display font-bold mb-1">SketchUp + V-Ray + D5 Render + AI</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-display font-black">{formatPrice(FRONT_END_PRICE)}</span>
            <span className="text-gray-500 text-sm line-through">{formatPrice(FRONT_END_ORIGINAL_PRICE)}</span>
            <span className="bg-white/10 text-white text-xs font-bold px-2 py-0.5 rounded-full border border-white/20">{Math.round((1 - FRONT_END_PRICE / FRONT_END_ORIGINAL_PRICE) * 100)}% OFF</span>
          </div>
        </div>

        <div className="px-6 pt-5 pb-6">
          <div className="mb-4 rounded-xl border border-gray-200 bg-gray-50 p-3">
            <div className="mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-500">4 courses included</div>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
              {["SketchUp Pro", "V-Ray Photorealism", "D5 Render AI", "AI for Designers"].map((c) => (
                <div key={c} className="flex items-center gap-1.5 text-xs font-semibold text-gray-900">
                  <CheckCircle2 size={12} className={`shrink-0 ${c === 'AI for Designers' ? 'text-violet-600' : 'text-green-600'}`} /> {c}
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {["4 Premium Courses", "10,000+ Textures", "Official Certificate", "24/7 Team Support", "Lifetime Access"].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-gray-700 font-medium">
                <CheckCircle2 size={12} className="text-gray-500 shrink-0" /> {item}
              </div>
            ))}
            <div className="col-span-2 flex items-center gap-2 text-xs font-bold bg-green-50 border border-green-200 rounded-lg px-3 py-2 text-green-700">
              <Download size={11} className="shrink-0" /> Software Download - All Links Included
            </div>
          </div>

          {/* AutoCAD Add-on */}
          <div
            onClick={() => {
              // ticking the add-on is a real "add to cart"
              if (!autocadAddon) trackMeta('AddToCart', { content_name: 'AutoCAD add-on', value: AUTOCAD_ADDON_PRICE, currency: 'USD' });
              setAutocadAddon(!autocadAddon);
            }}
            className={`rounded-xl border-2 px-4 py-3.5 mb-5 cursor-pointer transition-all ${autocadAddon ? 'border-orange-400 bg-orange-50' : 'border-gray-200 bg-gray-50 hover:border-gray-300'}`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${autocadAddon ? 'bg-orange-500 border-orange-500' : 'border-gray-300 bg-white'}`}>
                {autocadAddon && <Check size={12} className="text-white" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-gray-700" />
                    <span className="text-sm font-bold text-gray-900">AutoCAD</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="bg-orange-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">Add-on</span>
                    <span className="text-sm font-black text-gray-900">+ {formatPrice(AUTOCAD_ADDON_PRICE)}</span>
                  </div>
                </div>
                <p className="text-xs font-semibold text-gray-700 mb-0.5">Complete Planning & Floor Plans Course</p>
                <p className="text-[11px] text-gray-500">Master professional floor plans, site plans & construction drawings. The perfect companion to your 3D workflow.</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl px-4 py-2.5 mb-5 flex items-center justify-between border border-gray-200">
            <div className="flex items-center gap-2">
              <Timer size={13} className="text-gray-700 animate-pulse" />
              <span className="text-xs font-bold text-gray-900">Offer ends in:</span>
            </div>
            <div className="font-display font-bold text-sm tabular-nums text-gray-900 bg-white px-2.5 py-1 rounded-md border border-gray-200 shadow-sm">
              {f(timeLeft.h)}:{f(timeLeft.m)}:{f(timeLeft.s)}
            </div>
          </div>

          <label className="block text-xl font-black text-gray-900 mb-2">Email</label>
          <div className="relative mb-1">
            <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              autoFocus
              onChange={(e) => { setEmail(e.target.value); setEmailError(false); }}
              className={`w-full pl-10 pr-4 py-3.5 bg-white border-2 ${emailError ? "border-red-500" : "border-gray-900"} rounded-xl text-sm font-medium focus:outline-none transition-all`}
            />
          </div>
          {emailError && <p className="text-red-500 text-[10px] mb-2 font-bold">Enter a valid email address</p>}

          <ModernPaymentForm bare email={email} onSuccess={handleSuccess} amount={`$${totalPrice}`} />

          <div className="flex items-center justify-center gap-1.5 mt-4 text-[11px] text-gray-500 font-medium text-center">
            🎓 Skill Certificate will be automatically mailed after you complete the course.
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;