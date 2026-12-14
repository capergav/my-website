"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  WheatOff, Leaf, BarChart3, Star, Flame, Sprout, MilkOff, ShieldCheck, MessageSquare,
  Layers, Image as ImageIcon, Smartphone, Languages as LanguagesIcon, CalendarCheck,
} from "lucide-react";
import { AnalyticsDemo } from "@/app/components/AnalyticsDemo";
import { useIsMobile } from "@/lib/useIsMobile";
import { locales, t, type Locale } from "@/app/lib/translations";
import {
  motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence, useInView,
} from 'motion/react';

// ── Image constants ────────────────────────────────────────────────────────────
const CT_HERO_URL    = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80";
const CT_STEAK_URL   = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80";
const CT_SALMON_URL  = "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80";
const CT_DESSERT_URL = "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80";
const CT_PASTA_URL   = "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=80";
const FRIES_IMAGE_URL  = "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=200&q=80";
const BURGER_IMAGE_URL = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80";
const EXAMPLE_MENU_URL = "/menu/gavinrgallant-1";
// Make it yours card images
const PASTA_IMG    = "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=200&q=80";
const STEAK_IMG    = "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=200&q=80";
const SALAD_IMG    = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&q=80";
const SUSHI_IMG    = "https://images.unsplash.com/photo-1553621042-f6e147245754?w=200&q=80";
const COCKTAIL_IMG = "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=200&q=80";
const CAKE_IMG     = "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&q=80";
const CAT_HERO_1   = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80";
const CAT_HERO_2   = "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80";

// ── Logo components ────────────────────────────────────────────────────────────
function DLLogoDark({ width = 44, height = 40 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 44 40" fill="none">
      <path d="M4 3 L4 37 Q4 37 15 37 Q30 37 30 20 Q30 3 15 3 Z" fill="none" stroke="#c9a030" strokeWidth="2.6" strokeLinejoin="round" />
      <line x1="26" y1="3" x2="26" y2="37" stroke="#faf8f5" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="26" y1="37" x2="42" y2="37" stroke="#faf8f5" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
function DLLogoNav({ width = 32, height = 29 }: { scrolled: boolean; width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 44 40" fill="none">
      <path d="M4 3 L4 37 Q4 37 15 37 Q30 37 30 20 Q30 3 15 3 Z" fill="none" stroke="#c9a030" strokeWidth="2.6" strokeLinejoin="round" />
      <line x1="26" y1="3" x2="26" y2="37" stroke="#faf8f5" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="26" y1="37" x2="42" y2="37" stroke="#faf8f5" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

// ── CountUp ────────────────────────────────────────────────────────────────────
function CountUp({ to, duration = 1.5, prefix = "", suffix = "" }: { to: number | string; duration?: number; prefix?: string; suffix?: string }) {
  const [val, setVal] = useState<number | string>(to);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (typeof to !== 'number') { setVal(to); return; }
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVal(0);
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / (duration * 1000));
          const eased = 1 - Math.pow(1 - t, 3);
          setVal(Math.round(to * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to, duration]);
  return <span ref={ref}>{prefix}{val}{suffix}</span>;
}

// ── FeatureCard3D ──────────────────────────────────────────────────────────────
function FeatureCard3D({ feature, delay, rm }: { feature: typeof FEATURES[0]; delay: number; rm: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 20 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 20 });
  const [hovered, setHovered] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (rm || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); setHovered(false); };

  return (
    <motion.div
      ref={cardRef}
      className="relative bg-gradient-to-br from-white to-[#faf8f5] rounded-2xl border border-[#2c2a26]/8 p-6 overflow-hidden group cursor-default"
      style={{
        transformPerspective: 800,
        transformStyle: 'preserve-3d',
        rotateX: rm ? 0 : rotX,
        rotateY: rm ? 0 : rotY,
      }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      whileHover={rm ? {} : { borderColor: '#8b6914', y: -6, boxShadow: '0 16px 40px -12px rgba(139,105,20,0.15)' }}
      {...(rm ? {} : {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, delay },
      })}
    >
      {/* Gold shimmer sweep */}
      {!rm && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(110deg, transparent 20%, rgba(201,160,48,0.08) 50%, transparent 80%)' }}
          initial={{ x: '-120%' }}
          animate={hovered ? { x: '120%' } : { x: '-120%' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        />
      )}

      {/* +/- corner icon */}
      <div className="absolute top-4 right-4 w-5 h-5 flex items-center justify-center transition-colors text-[#2c2a26]/25 group-hover:text-[#8b6914]">
        <motion.span
          className="text-base leading-none font-light select-none"
          animate={hovered && !rm ? { rotate: 45 } : { rotate: 0 }}
          transition={{ duration: 0.2 }}
        >+</motion.span>
      </div>

      <motion.div
        className="feature-icon-wrap w-10 h-10 rounded-xl bg-[#8b6914]/10 flex items-center justify-center mb-4 text-[#8b6914]"
        animate={hovered && !rm ? { rotate: 360 } : { rotate: 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        {feature.icon}
      </motion.div>
      <h3 className="text-base font-semibold text-[#2c2a26] mb-2">{feature.title}</h3>
      <p className="text-sm text-[#6b6560] leading-relaxed">{feature.desc}</p>
    </motion.div>
  );
}

// ── Live Translation Demo ──────────────────────────────────────────────────────
type DemoLang = {
  categoryName: string;
  categoryNote: string;
  items: [string, string, string];
  /** Short descriptions for the first two items (used by the hero demo). */
  descs: [string, string];
  /** Sibling course tabs, so every tab in the mockup translates — not just the active one. */
  appetizers: string;
  desserts: string;
  /** Top-level menu tabs in the hero demo. */
  lunch: string;
  dinner: string;
};
// Demo-only copy for The Copper Table. UI chrome (dietary key, "All Items",
// "Tap to read more") comes from app/lib/translations.ts via t(), same as the
// real customer menu.
const DEMO_TRANSLATIONS: Record<Locale, DemoLang> = {
  en:  { categoryName: "Mains", categoryNote: "All entrées served with soup or salad and house bread.", items: ["Seared Duck Confit", "Atlantic Salmon", "Crème Brûlée"], descs: ["24-hour confit, cherry jus, root vegetables", "Pan-seared fillet, lemon beurre blanc, capers"], appetizers: "Appetizers", desserts: "Desserts", lunch: "Lunch", dinner: "Dinner" },
  fr:  { categoryName: "Plats principaux", categoryNote: "Tous les plats sont servis avec soupe ou salade et pain maison.", items: ["Confit de Canard Saisi", "Saumon de l'Atlantique", "Crème Brûlée"], descs: ["Confit 24 heures, jus de cerise, légumes racines", "Filet poêlé, beurre blanc au citron, câpres"], appetizers: "Entrées", desserts: "Desserts", lunch: "Déjeuner", dinner: "Dîner" },
  es:  { categoryName: "Platos principales", categoryNote: "Todos los platos se sirven con sopa o ensalada y pan de la casa.", items: ["Pato Confitado Dorado", "Salmón del Atlántico", "Crema Catalana"], descs: ["Confitado 24 horas, jugo de cereza, tubérculos", "Filete a la plancha, beurre blanc de limón, alcaparras"], appetizers: "Entrantes", desserts: "Postres", lunch: "Almuerzo", dinner: "Cena" },
  ar:  { categoryName: "الأطباق الرئيسية", categoryNote: "تقدم جميع الأطباق الرئيسية مع الحساء أو السلطة وخبز البيت.", items: ["بط كونفيت مقلي", "سلمون أطلنطي", "كريم بروليه"], descs: ["كونفيت لمدة 24 ساعة، صلصة الكرز، خضروات جذرية", "فيليه محمّر، صلصة الزبدة بالليمون، كبر"], appetizers: "المقبلات", desserts: "الحلويات", lunch: "الغداء", dinner: "العشاء" },
  zh:  { categoryName: "主菜", categoryNote: "所有主菜均配汤或沙拉以及自制面包。", items: ["煎鸭腿肉", "大西洋三文鱼", "焦糖布丁"], descs: ["24小时油封，樱桃酱汁，根茎蔬菜", "香煎鱼柳，柠檬黄油白酱，酸豆"], appetizers: "前菜", desserts: "甜点", lunch: "午餐", dinner: "晚餐" },
  ko:  { categoryName: "메인 요리", categoryNote: "모든 메인 요리는 수프 또는 샐러드와 홈메이드 빵과 함께 제공됩니다.", items: ["구운 오리 콩피", "대서양 연어", "크렘 브륄레"], descs: ["24시간 콩피, 체리 소스, 뿌리채소", "팬에 구운 필레, 레몬 뵈르 블랑, 케이퍼"], appetizers: "애피타이저", desserts: "디저트", lunch: "점심", dinner: "저녁" },
  pa:  { categoryName: "ਮੁੱਖ ਪਕਵਾਨ", categoryNote: "ਸਾਰੇ ਮੁੱਖ ਪਕਵਾਨ ਸੂਪ ਜਾਂ ਸਲਾਦ ਅਤੇ ਘਰੇਲੂ ਰੋਟੀ ਨਾਲ ਪਰੋਸੇ ਜਾਂਦੇ ਹਨ।", items: ["ਸੀਅਰਡ ਡੱਕ ਕੌਂਫਿਟ", "ਅਟਲਾਂਟਿਕ ਸੈਲਮਨ", "ਕ੍ਰੇਮ ਬਰੂਲੀ"], descs: ["24 ਘੰਟੇ ਦਾ ਕੌਂਫਿਟ, ਚੈਰੀ ਸਾਸ, ਜੜ੍ਹ ਵਾਲੀਆਂ ਸਬਜ਼ੀਆਂ", "ਤਵੇ 'ਤੇ ਭੁੰਨਿਆ ਫਿਲੇ, ਨਿੰਬੂ ਮੱਖਣ ਸਾਸ, ਕੇਪਰ"], appetizers: "ਸ਼ੁਰੂਆਤੀ", desserts: "ਮਿਠਾਈਆਂ", lunch: "ਦੁਪਹਿਰ ਦਾ ਖਾਣਾ", dinner: "ਰਾਤ ਦਾ ਖਾਣਾ" },
  yue: { categoryName: "主菜", categoryNote: "所有主菜均配湯或沙律及自家製麵包。", items: ["煎鴨腿", "大西洋三文魚", "焦糖布甸"], descs: ["24小時油封，車厘子汁，根莖蔬菜", "香煎魚柳，檸檬牛油白汁，水瓜柳"], appetizers: "前菜", desserts: "甜品", lunch: "午餐", dinner: "晚餐" },
  tl:  { categoryName: "Pangunahing Putahe", categoryNote: "Lahat ng pangunahing putahe ay may kasamang sopas o salad at tinapay.", items: ["Inihaw na Pato", "Atlantikong Salmon", "Krema Brulée"], descs: ["24-oras na confit, sarsang cherry, mga gulay-ugat", "Piniritong fillet, lemon beurre blanc, capers"], appetizers: "Pampagana", desserts: "Panghimagas", lunch: "Tanghalian", dinner: "Hapunan" },
  hi:  { categoryName: "मुख्य व्यंजन", categoryNote: "सभी मुख्य व्यंजन सूप या सलाद और घर की बनी रोटी के साथ परोसे जाते हैं।", items: ["सीयर्ड डक कॉन्फिट", "अटलांटिक सालमन", "क्रेम ब्रूले"], descs: ["24 घंटे का कॉन्फिट, चेरी सॉस, जड़ वाली सब्ज़ियाँ", "तवे पर सेंका फ़िले, नींबू बटर सॉस, केपर्स"], appetizers: "क्षुधावर्धक", desserts: "मिठाइयाँ", lunch: "दोपहर का भोजन", dinner: "रात का भोजन" },
  it:  { categoryName: "Secondi", categoryNote: "Tutti i secondi sono serviti con zuppa o insalata e pane della casa.", items: ["Confit d'Anatra Scottato", "Salmone dell'Atlantico", "Crème Brûlée"], descs: ["Confit di 24 ore, salsa di ciliegie, ortaggi a radice", "Filetto scottato in padella, beurre blanc al limone, capperi"], appetizers: "Antipasti", desserts: "Dolci", lunch: "Pranzo", dinner: "Cena" },
  de:  { categoryName: "Hauptgerichte", categoryNote: "Alle Hauptgerichte werden mit Suppe oder Salat und hausgemachtem Brot serviert.", items: ["Gebratenes Entenconfit", "Atlantischer Lachs", "Crème brûlée"], descs: ["24 Stunden Confit, Kirschjus, Wurzelgemüse", "Gebratenes Filet, Zitronen-Beurre-blanc, Kapern"], appetizers: "Vorspeisen", desserts: "Desserts", lunch: "Mittagessen", dinner: "Abendessen" },
  ja:  { categoryName: "メイン料理", categoryNote: "メイン料理はすべてスープまたはサラダと自家製パンが付きます。", items: ["鴨のコンフィ", "大西洋サーモン", "クレームブリュレ"], descs: ["24時間のコンフィ、チェリーソース、根菜", "フィレのポワレ、レモンのブールブラン、ケッパー"], appetizers: "前菜", desserts: "デザート", lunch: "ランチ", dinner: "ディナー" },
};
const DEMO_PRICES = ["$24.00", "$22.00", "$14.00"];
const DEMO_IMAGES = [CT_STEAK_URL, CT_SALMON_URL, CT_DESSERT_URL];

function LiveTranslationDemo({ rm }: { rm: boolean }) {
  const [activeLang, setActiveLang] = useState<Locale>("en");
  const langData = DEMO_TRANSLATIONS[activeLang] ?? DEMO_TRANSLATIONS.en;
  const { categoryName, categoryNote, items: names } = langData;
  const activeLabel = LANGUAGES.find((l) => l.code === activeLang)?.name ?? "English";
  // Mirror the real customer menu: Arabic flips the phone mockup to RTL.
  const isRtl = LANGUAGES.find((l) => l.code === activeLang)?.rtl ?? false;

  return (
    <section id="languages" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div className="text-center mb-14"
          {...(rm ? {} : { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } })}
        >
          <p className="text-xs font-semibold tracking-widest text-[#8b6914] uppercase mb-3">MULTILINGUAL</p>
          <h2 style={{ fontFamily: "Georgia, serif" }} className="text-4xl sm:text-5xl font-semibold text-[#2c2a26]">
            Tap a language. Watch it translate.
          </h2>
          <p className="text-lg text-[#6b6560] max-w-xl mx-auto mt-4">
            Guests tap one button and your entire menu translates instantly. Powered by real machine translation.
          </p>
          <motion.div className="h-0.5 bg-[#8b6914] mt-4 mx-auto origin-left" style={{ width: 80 }}
            {...(rm ? {} : { initial: { scaleX: 0 }, whileInView: { scaleX: 1 }, viewport: { once: true }, transition: { duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] } })}
          />
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Phone mockup */}
          <motion.div
            className="flex-shrink-0 w-full lg:w-auto flex justify-center"
            {...(rm ? {} : { initial: { opacity: 0, x: -30 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } })}
          >
            <div dir={isRtl ? "rtl" : "ltr"} className="rounded-3xl overflow-hidden shadow-2xl border-4 border-[#2c2a26]/10 w-64 sm:w-72 bg-white">
              <div className="relative h-32 overflow-hidden">
                <img src={CT_HERO_URL} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <p className="absolute bottom-3 w-full text-center text-white font-serif text-lg font-semibold drop-shadow">The Copper Table</p>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-sm">
                  <span className="text-xs font-medium text-gray-900">{activeLabel.length > 8 ? activeLabel.slice(0,7)+'…' : activeLabel}</span>
                  <svg className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {/* Category image tiles */}
              <div className="flex gap-3 px-3 py-2 bg-white border-b border-gray-100">
                {[
                  { img: CT_STEAK_URL, active: true },
                  { img: CT_PASTA_URL, active: false },
                  { img: CT_DESSERT_URL, active: false },
                ].map((cat, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className={`w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 ${cat.active ? "ring-2 ring-[#8b6914] ring-offset-1" : "ring-1 ring-gray-200"}`}>
                      <img src={cat.img} alt="" className="w-full h-full object-cover" />
                    </div>
                    <span className={`text-[8px] font-bold tracking-wider ${cat.active ? "text-[#8b6914]" : "text-gray-400"}`}>
                      {(i === 0 ? categoryName.split(" ")[0] : i === 1 ? langData.appetizers : langData.desserts).toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mx-3 mt-3 mb-1">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${activeLang}-cat`}
                    className="text-[10px] font-bold text-[#2c2a26] uppercase tracking-widest mb-0.5"
                    initial={rm ? {} : { rotateX: -60, opacity: 0 }}
                    animate={{ rotateX: 0, opacity: 1 }}
                    exit={rm ? {} : { rotateX: 60, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 250, damping: 25 }}
                    style={{ display: 'inline-block', transformStyle: 'preserve-3d', transformOrigin: 'center' }}
                  >
                    {categoryName}
                  </motion.p>
                </AnimatePresence>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${activeLang}-note`}
                    className="text-[9px] italic text-gray-400 mb-2"
                    initial={rm ? {} : { rotateX: -60, opacity: 0 }}
                    animate={{ rotateX: 0, opacity: 1 }}
                    exit={rm ? {} : { rotateX: 60, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 250, damping: 25, delay: 0.03 }}
                    style={{ display: 'block', transformStyle: 'preserve-3d', transformOrigin: 'center' }}
                  >
                    {categoryNote}
                  </motion.p>
                </AnimatePresence>
              </div>
              {/* Dietary key */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-[#6b6560] py-1 px-3">
                <span className="font-medium tracking-wide uppercase">{t("dietary.key", activeLang)}</span>
                <span className="flex items-center gap-1"><WheatOff size={11} className="text-[#6b6560]" /> {t("dietary.glutenFree", activeLang)}</span>
                <span className="flex items-center gap-1"><Leaf size={11} className="text-[#6b6560]" /> {t("dietary.vegan", activeLang)}</span>
              </div>
              <div className="space-y-2 mx-3 mb-3">
                {names.map((name, idx) => (
                  <div key={`${activeLang}-${idx}`} className="flex bg-white rounded-xl border border-gray-100 overflow-hidden">
                    <img src={DEMO_IMAGES[idx]} alt={name} className="w-16 object-cover flex-shrink-0 self-stretch" />
                    <div className="p-2.5 flex flex-col justify-center min-w-0">
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={`${activeLang}-name-${idx}`}
                          className="text-sm font-serif font-semibold text-[#2c2a26] leading-snug"
                          initial={rm ? {} : { rotateX: -60, opacity: 0 }}
                          animate={{ rotateX: 0, opacity: 1 }}
                          exit={rm ? {} : { rotateX: 60, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 250, damping: 25, delay: idx * 0.06 }}
                          style={{ display: 'inline-block', transformStyle: 'preserve-3d', transformOrigin: 'center' }}
                        >
                          {name}
                        </motion.p>
                      </AnimatePresence>
                      <p className="text-[#8b6914] text-sm font-bold">{DEMO_PRICES[idx]}</p>
                      <div className="flex items-center gap-1.5 mt-0.5 opacity-60 text-[#2c2a26]">
                        {idx === 0 && <><Star size={11} /><WheatOff size={11} /></>}
                        {idx === 1 && <><WheatOff size={11} /><Leaf size={11} /></>}
                        {idx === 2 && <Star size={11} />}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pb-3 text-center">
                <span className="inline-flex items-center gap-1.5 text-[10px] text-gray-300">
                  <svg width="10" height="9" viewBox="0 0 44 40" fill="none">
                    <path d="M4 3 L4 37 Q4 37 15 37 Q30 37 30 20 Q30 3 15 3 Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
                    <line x1="26" y1="3" x2="26" y2="37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    <line x1="26" y1="37" x2="42" y2="37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Powered by DineLinks
                </span>
              </div>
            </div>
          </motion.div>

          {/* Language selector — pill buttons */}
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#2c2a26] mb-4 text-center lg:text-left">Tap a language to preview it live:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 w-full">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  lang={htmlLang(lang.code)}
                  aria-pressed={activeLang === lang.code}
                  onClick={() => setActiveLang(lang.code)}
                  className={`flex items-center justify-center px-3 py-2 rounded-full border transition-colors touch-manipulation w-full ${
                    activeLang === lang.code
                      ? "border-[#8b6914] bg-[#8b6914]/5 text-[#8b6914]"
                      : "border-[#e8e4dd] bg-white text-[#2c2a26] hover:border-[#8b6914] hover:text-[#8b6914]"
                  }`}
                >
                  <span className="text-sm font-medium">{lang.name}</span>
                </button>
              ))}
            </div>
            <motion.div
              className="mt-8 rounded-2xl border border-[#8b6914]/30 bg-[#8b6914]/5 p-5"
              {...(rm ? {} : { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true }, transition: { duration: 0.6, delay: 0.3 } })}
            >
              <p className="text-[#2c2a26] text-sm leading-relaxed">
                Perfect for restaurants in tourist areas, diverse neighborhoods, and cities with international visitors.{' '}
                <strong>One menu, {LANGUAGES.length} languages, zero extra work.</strong>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Hero mini-menu demo (auto-cycles languages) ────────────────────────────────
const HERO_CYCLE_MS = 3000;
/** After a touch/click on the demo, resume cycling this long after the last interaction. */
const HERO_RESUME_MS = 6000;

/** BCP-47 tag for the lang attribute, so browsers pick the right CJK glyphs. */
function htmlLang(code: Locale): string {
  if (code === "zh") return "zh-Hans";
  if (code === "yue") return "zh-Hant-HK";
  if (code === "tl") return "fil";
  return code;
}

function HeroMenuDemo() {
  const [locale, setLocale] = useState<Locale>("en");
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touchPaused, setTouchPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  // Assume reduced motion until the client says otherwise, so nothing cycles before hydration.
  const [reduced, setReduced] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inView = useInView(rootRef, { amount: 0.3 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => () => { if (resumeTimer.current) clearTimeout(resumeTimer.current); }, []);

  const cycling = !reduced && !manual && !hovered && !focused && !touchPaused && !pickerOpen && inView;

  useEffect(() => {
    if (!cycling) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      setLocale((cur) => {
        const i = LANGUAGES.findIndex((l) => l.code === cur);
        return LANGUAGES[(i + 1) % LANGUAGES.length].code;
      });
    }, HERO_CYCLE_MS);
    return () => clearInterval(id);
  }, [cycling]);

  // Close the picker on an outside tap.
  useEffect(() => {
    if (!pickerOpen) return;
    const onDown = (e: PointerEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) setPickerOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [pickerOpen]);

  const onInteract = () => {
    setTouchPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setTouchPaused(false), HERO_RESUME_MS);
  };

  const pick = (code: Locale) => {
    setLocale(code);
    setManual(true); // a deliberate choice stops auto-cycling for good
    setPickerOpen(false);
  };

  const d = DEMO_TRANSLATIONS[locale] ?? DEMO_TRANSLATIONS.en;
  const isRtl = LANGUAGES.find((l) => l.code === locale)?.rtl ?? false;
  const label = LANGUAGES.find((l) => l.code === locale)?.name ?? "English";
  const fade = { duration: reduced ? 0 : 0.45, ease: [0.4, 0, 0.2, 1] as const };

  const items = [
    { name: d.items[0], desc: d.descs[0], price: "$24.00", img: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=200&q=80", icons: ["wf", "lf"] },
    { name: d.items[1], desc: d.descs[1], price: "$22.00", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&q=80", icons: ["star"] },
  ];
  const keyItem = { display: "flex", alignItems: "center", gap: 3, fontSize: 9, color: "#6b6560", whiteSpace: "nowrap" as const };

  return (
    <div
      ref={rootRef}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setHovered(false); }}
      onPointerDown={(e) => { if (e.pointerType !== "mouse") onInteract(); }}
      onFocus={() => setFocused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false); }}
      style={{
        width: 300,
        borderRadius: 40,
        overflow: "hidden",
        background: "#faf8f5",
        boxShadow: "0 32px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.06)",
        margin: "0 auto",
        // The hero column is text-center on mobile; the phone should read like a real menu.
        textAlign: "start",
      }}
    >
      {/* Hero */}
      <div style={{ position: "relative", height: 140 }}>
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80"
          alt="Restaurant"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%)"
        }} />

        {/* Language button — opens a picker; picking stops the auto-cycle */}
        <div ref={pickerRef} style={{ position: "absolute", top: 12, right: 12, zIndex: 5 }}>
          <button
            type="button"
            onClick={() => setPickerOpen((o) => !o)}
            aria-haspopup="listbox"
            aria-expanded={pickerOpen}
            aria-label={`Menu language: ${label}. Choose a language`}
            style={{
              background: "rgba(255,255,255,0.92)",
              backdropFilter: "blur(8px)",
              borderRadius: 20, padding: "5px 12px",
              display: "flex", alignItems: "center", gap: 6,
              boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
              border: "none", cursor: "pointer",
            }}
          >
            <span style={{ display: "grid", color: "#2c2a26", fontSize: 12, fontWeight: 500 }}>
              <AnimatePresence initial={false}>
                <motion.span
                  key={locale}
                  lang={htmlLang(locale)}
                  style={{ gridArea: "1 / 1", whiteSpace: "nowrap" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={fade}
                >
                  {label}
                </motion.span>
              </AnimatePresence>
            </span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#2c2a26" strokeWidth="2.5">
              <path d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          {pickerOpen && (
            <ul
              role="listbox"
              aria-label="Choose a language"
              style={{
                position: "absolute", top: "calc(100% + 6px)", right: 0,
                width: 140, maxHeight: 200, overflowY: "auto",
                background: "#ffffff", borderRadius: 12,
                border: "1px solid #e8e4dd",
                boxShadow: "0 8px 24px rgba(0,0,0,0.16)",
                padding: 4, margin: 0, listStyle: "none",
              }}
            >
              {LANGUAGES.map((l) => (
                <li key={l.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={l.code === locale}
                    lang={htmlLang(l.code)}
                    dir={l.rtl ? "rtl" : "ltr"}
                    onClick={() => pick(l.code)}
                    style={{
                      width: "100%", textAlign: "start",
                      padding: "6px 10px", borderRadius: 8, border: "none", cursor: "pointer",
                      fontSize: 12, fontWeight: l.code === locale ? 700 : 500,
                      color: l.code === locale ? "#8b6914" : "#2c2a26",
                      background: l.code === locale ? "rgba(139,105,20,0.08)" : "transparent",
                    }}
                  >
                    {l.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Logo + Restaurant name */}
        <div style={{
          position: "absolute", bottom: 14, left: 0, right: 0,
          display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
        }}>
          <svg width="52" height="52" viewBox="0 0 72 72" fill="none"
            style={{ margin: "0 auto 6px", display: "block", filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.4))" }}>
            <circle cx="36" cy="36" r="33" fill="#ffffff" opacity="0.25" stroke="#ffffff" strokeWidth="2"/>
            <line x1="28" y1="18" x2="28" y2="30" stroke="#ffffff" strokeWidth="3" strokeLinecap="round"/>
            <line x1="33" y1="18" x2="33" y2="30" stroke="#ffffff" strokeWidth="3" strokeLinecap="round"/>
            <line x1="38" y1="18" x2="38" y2="30" stroke="#ffffff" strokeWidth="3" strokeLinecap="round"/>
            <path d="M28 30 Q28 36 33 36 Q38 36 38 30" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <line x1="33" y1="36" x2="33" y2="54" stroke="#ffffff" strokeWidth="3" strokeLinecap="round"/>
            <line x1="44" y1="18" x2="44" y2="26" stroke="#ffffff" strokeWidth="3" strokeLinecap="round"/>
            <path d="M44 26 Q44 32 48 33 L44 34 L44 54" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          </svg>
          <span style={{
            color: "#ffffff", fontFamily: "Georgia, serif",
            fontSize: 16, fontWeight: 600,
            textShadow: "0 1px 4px rgba(0,0,0,0.4)",
          }}>
            The Copper Table
          </span>
        </div>
      </div>

      {/* Translatable body. popLayout lets the outgoing language fade out on top
          while the incoming one fades in underneath — a true crossfade. The body
          has a fixed height so cycling through longer scripts never makes the
          hero jump. */}
      <div style={{ position: "relative", height: HERO_BODY_HEIGHT, overflow: "hidden" }}>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={locale}
            dir={isRtl ? "rtl" : "ltr"}
            lang={htmlLang(locale)}
            style={{ width: "100%" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fade}
          >
            {/* Row 1 — menus. Mirrors the layered tab bar on the real
                customer menu: top level is the menu, below it the course. */}
            <div style={{
              background: "#ffffff",
              borderBottom: "1px solid #e8e4dd",
              padding: "10px 12px 0",
              display: "flex", gap: 4,
            }}>
              {[
                { label: d.lunch, active: false },
                { label: d.dinner, active: true },
              ].map((menu, i) => (
                <div key={i} style={{ position: "relative", padding: "0 10px 8px" }}>
                  <span style={{
                    fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase",
                    color: menu.active ? "#8b6914" : "#9b958e",
                  }}>{menu.label}</span>
                  {menu.active && (
                    <span style={{
                      position: "absolute", left: 10, right: 10, bottom: 0,
                      height: 3, borderRadius: 999, background: "#8b6914",
                    }} />
                  )}
                </div>
              ))}
            </div>

            {/* Row 2 — courses within the active menu */}
            <div style={{
              background: "#f4f1ea",
              borderBottom: "1px solid #e8e4dd",
              padding: "10px 12px",
              display: "flex", gap: 14,
            }}>
              {[
                { label: d.appetizers, img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&q=80", active: false },
                { label: d.categoryName, img: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=100&q=80", active: true },
                { label: d.desserts, img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100&q=80", active: false },
              ].map((cat, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, width: 64 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14, overflow: "hidden",
                    outline: cat.active ? "2.5px solid #8b6914" : "2px solid #e2ddd4",
                    outlineOffset: cat.active ? 2 : 0,
                  }}>
                    <img src={cat.img} alt={cat.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <span style={{
                    fontSize: 8, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase",
                    textAlign: "center", lineHeight: 1.2,
                    color: cat.active ? "#8b6914" : "#6b6560",
                  }}>{cat.label}</span>
                </div>
              ))}
            </div>

            {/* Category note + dietary filter — mirrors the real menu, where the
                filter dropdown sits across from the category heading. */}
            <div style={{
              background: "#faf8f5", padding: "8px 14px 4px",
              display: "flex", alignItems: "flex-start", gap: 8,
            }}>
              <p style={{
                fontSize: 10, color: "#6b6560", fontStyle: "italic", margin: 0, flex: 1,
                display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
              }}>
                {d.categoryNote}
              </p>
              <div style={{
                flexShrink: 0,
                display: "flex", alignItems: "center", gap: 4,
                background: "#ffffff",
                border: "1px solid #e8e4dd",
                borderRadius: 8,
                padding: "4px 7px",
                boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                fontSize: 9, fontWeight: 500, color: "#2c2a26",
                whiteSpace: "nowrap",
              }}>
                {t("filter.all", locale)}
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Dietary key — translated through the same t() as the real menu */}
            <div style={{
              background: "#faf8f5",
              padding: "4px 14px 10px",
              display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 10, rowGap: 3,
            }}>
              <span style={{ fontSize: 9, fontWeight: 700, color: "#6b6560", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                {t("dietary.key", locale)}
              </span>
              <span style={keyItem}>
                <WheatOff size={11} strokeWidth={1.8} /> {t("dietary.glutenFree", locale)}
              </span>
              <span style={keyItem}>
                <Leaf size={11} strokeWidth={1.8} /> {t("dietary.vegan", locale)}
              </span>
              <span style={keyItem}>
                <Star size={11} strokeWidth={1.8} /> {t("dietary.chefsFavorite", locale)}
              </span>
            </div>

            {/* Items */}
            {items.map((item, idx) => (
              <div key={idx} style={{
                display: "flex", gap: 10,
                margin: "0 10px 8px",
                background: "#ffffff",
                borderRadius: 14,
                border: "1px solid #e8e4dd",
                overflow: "hidden",
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
              }}>
                <img
                  src={item.img} alt={item.name}
                  style={{ width: 70, objectFit: "cover", flexShrink: 0, alignSelf: "stretch" }}
                />
                <div style={{ padding: 10, paddingInlineStart: 0, flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 4 }}>
                    <span style={{ color: "#2c2a26", fontSize: 12, fontWeight: 700, fontFamily: "Georgia, serif", lineHeight: 1.3 }}>
                      {item.name}
                    </span>
                    <span dir="ltr" style={{ color: "#8b6914", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                      {item.price}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 5, margin: "4px 0 3px" }}>
                    {item.icons.includes("wf") && <WheatOff size={12} strokeWidth={1.8} color="#6b6560" />}
                    {item.icons.includes("lf") && <Leaf size={12} strokeWidth={1.8} color="#6b6560" />}
                    {item.icons.includes("star") && <Star size={12} strokeWidth={1.8} color="#6b6560" />}
                  </div>
                  <p style={{
                    color: "#6b6560", fontSize: 10, margin: "0 0 4px", lineHeight: 1.4,
                    display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical", overflow: "hidden",
                  }}>
                    {item.desc}
                  </p>
                  <span style={{ color: "#8b6914", fontSize: 10, fontWeight: 500 }}>
                    {t("ui.tapToReadMore", locale)} {isRtl ? "←" : "→"}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "8px 0 16px", color: "#6b6560", fontSize: 9, opacity: 0.6 }}>
        ⊡ Powered by DineLinks
      </div>
    </div>
  );
}
const HERO_BODY_HEIGHT = 452; // tallest language (Français) measures 449px

// ── Language strip (sits directly under the hero) ──────────────────────────────
function LanguageStrip() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full relative z-10 mt-10 lg:mt-12">
      <p className="sr-only">Supported menu languages:</p>
      {/* Separators only at lg+, where the strip fits on one row — on smaller
          screens it wraps, and a dot would land at the start of a line. */}
      <ul className="flex flex-wrap justify-center items-center gap-x-4 lg:gap-x-3 gap-y-1.5 text-sm text-[#6b6560]/80">
        {LANGUAGES.map((l, i) => (
          <li key={l.code} className="flex items-center gap-x-3">
            {i > 0 && <span aria-hidden="true" className="hidden lg:inline text-[#8b6914]/40">·</span>}
            <span lang={htmlLang(l.code)} dir={l.rtl ? "rtl" : "ltr"} className="whitespace-nowrap">{l.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Section divider ────────────────────────────────────────────────────────────
function SectionDivider({ from, to }: { from: string; to: string }) {
  return (
    <div style={{ background: from, display: 'block', lineHeight: 0 }}>
      <svg viewBox="0 0 1440 28" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%' }} preserveAspectRatio="none">
        <polygon points="0,28 1440,0 1440,28" fill={to} />
      </svg>
    </div>
  );
}

// ── Data ───────────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Instant updates",
    desc: "Change prices, add items, or mark things 86'd. Your live menu updates the moment you save.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: "Your brand, your style",
    desc: "Choose from 12 curated theme presets or build your own with a custom color picker. Nine font choices, plus your own logo, hero photo, and category images.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8C8 10 5.9 16.17 3.82 22M2 6c8-4 16-2 18 6-2 4-6 6-12 6" />
      </svg>
    ),
    title: "Dietary labels",
    desc: "Chef's favorite, vegan, gluten-free, spicy, nut-free, dairy-free, vegetarian — mark any dish and guests filter in one tap.",
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    title: "Built-in analytics",
    desc: "See exactly how guests use your menu — views over time, unique visitors, most-viewed dishes, peak hours, and the languages they actually pick.",
  },
  {
    icon: <MessageSquare className="w-5 h-5" />,
    title: "Guest feedback",
    desc: "Guests leave star ratings and comments right from your menu — zero extra setup. Every response lands in your analytics dashboard so you know what's working.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
    title: "Custom categories",
    desc: "Starters, mains, desserts — or anything you want. Add category images, write category notes, and drag-to-reorder.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    title: "QR codes, flexible and stylish",
    desc: "Six print-ready formats — table sticker, table tent, wall poster, A-frame sign, counter card and coaster. Set your own colours, square or dot modules, and drop your logo in the middle. Download as PNG, or just share the link.",
  },
  {
    icon: <Layers className="w-5 h-5" />,
    title: "Multiple menus, layered categories",
    desc: "Run a Lunch menu and a Dinner menu side by side, each with its own Appetizers, Mains and Desserts. Guests pick the menu first, then the course — no scrolling past breakfast at 8pm.",
  },
  {
    icon: <ImageIcon className="w-5 h-5" />,
    title: "Photos that sell the dish",
    desc: "Add a photo to any item, category and to your header. Guests tap a dish to open it full-size with the full description and dietary icons.",
  },
  {
    icon: <Smartphone className="w-5 h-5" />,
    title: "No app to download",
    desc: "Your menu is a web page. Guests scan and it opens — no install, no account, no waiting on the restaurant's wifi to fetch a 12MB PDF.",
  },
  {
    icon: <LanguagesIcon className="w-5 h-5" />,
    title: "13 languages, one tap",
    desc: "English, French, Spanish, Simplified Chinese, Cantonese, Arabic, Korean, Punjabi, Hindi, Filipino, Italian, German and Japanese — including full right-to-left layout for Arabic.",
  },
  {
    icon: <CalendarCheck className="w-5 h-5" />,
    title: "60 days free, then one flat price",
    desc: "Two full months on us, no credit card to start. After that it's a single monthly fee — no per-scan charges, no commission on what you sell, no add-on tiers.",
  },
];

const STEPS = [
  {
    num: "1",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
    title: "Create your account",
    desc: "Sign up free in 30 seconds. DineLinks automatically creates your restaurant profile — no setup wizard, no onboarding call.",
  },
  {
    num: "2",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    title: "Build your menu",
    desc: "Add dishes, upload photos, set prices, create categories. Most restaurants finish in under 30 minutes.",
  },
  {
    num: "3",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
      </svg>
    ),
    title: "Share with guests",
    desc: "Copy your link, download your QR code, add it to Instagram or your website. You're live immediately.",
  },
];

// Derived from the single source of truth in app/lib/translations.ts, so the
// language count and names on this page can never drift. Native-script names
// only — no flags (a language is not a country).
const RTL_LOCALES: Locale[] = ["ar"];
const LANGUAGES = locales.map((l) => ({
  code: l.value,
  name: l.label,
  rtl: RTL_LOCALES.includes(l.value),
}));

const BEFORE_ITEMS = [
  "📄 Reprinted menus every season",
  "💸 Print costs add up",
  "🗑️ Wasted paper when prices change",
  "🚫 Hard to update specials daily",
  "🌐 No translation for tourists",
  "❓ No idea which dishes get looked at",
];

const AFTER_ITEMS = [
  "📱 One QR code, always up to date",
  "💰 Update menus without reprinting",
  "🔄 Update prices in seconds",
  "✨ Mark items 86'd instantly",
  "🌍 13 languages, one menu",
  "📊 See which dishes guests actually view",
];

// ── Main component ─────────────────────────────────────────────────────────────
export default function HomePage() {
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rm = prefersReducedMotion;
  const isMobile = useIsMobile();

  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true); // default to logged-in state
  const [ctaHovered, setCtaHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 20, damping: 15, mass: 1.2 });
  const springY = useSpring(mouseY, { stiffness: 20, damping: 15, mass: 1.2 });
  const rotateY = useTransform(springX, [-1, 1], [-6, 6]);
  const rotateX = useTransform(springY, [1, -1], [-4, 4]);

  useEffect(() => {
    import("@/app/lib/supabase").then(({ createSupabaseClient }) => {
      createSupabaseClient().auth.getUser().then(({ data }) => {
        setIsLoggedIn(!!data.user);
      });
    });
  }, []);

  // Scroll
  const { scrollY, scrollYProgress } = useScroll();
  const phoneY = useTransform(scrollY, [0, 600], [0, rm ? 0 : -60]);
  // Parallax for blobs
  const blob1Y = useTransform(scrollY, [0, 2000], [0, rm ? 0 : -300]);
  const blob2Y = useTransform(scrollY, [0, 2000], [0, rm ? 0 : -180]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 2);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, [mouseX, mouseY]);

  const enter = (delay = 0) => rm ? {} : {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-100px' } as const,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  };
  const underline = (delay = 0.2) => rm ? {} : {
    initial: { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true } as const,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'DineLinks',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            description: 'Digital QR code menus for restaurants. Customers scan to view menus in 13 languages. No reprinting — update in seconds.',
            url: 'https://dinelinks.com',
            featureList: [
              'QR code menu generation',
              '13 language menu translation',
              'Real-time menu updates',
              'Mobile-optimized customer view',
              'Restaurant analytics dashboard',
              'No paper menu reprinting',
            ],
          }),
        }}
      />
      <style>{`
        @keyframes periodic-shimmer{0%,75%,100%{transform:translateX(-150%) skewX(-15deg);opacity:0}80%{opacity:1}95%{transform:translateX(150%) skewX(-15deg);opacity:0}}
        @keyframes banner-shine{0%{background-position:-200% center}100%{background-position:400% center}}
        @keyframes live-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.4;transform:scale(0.85)}}
        @keyframes ring-out{0%{transform:scale(1);opacity:0.7}100%{transform:scale(1.5);opacity:0}}
        @keyframes wiggle{0%,100%{transform:translateX(0)}33%{transform:translateX(2px)}66%{transform:translateX(-2px)}}
        .hero-primary-cta{position:relative;overflow:hidden}
        .hero-primary-cta::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,0.22) 50%,transparent 65%);animation:periodic-shimmer 4s ease-in-out infinite;pointer-events:none}
        .pricing-banner-shine{background:linear-gradient(110deg,#7a5c12 30%,#c9a030 50%,#7a5c12 70%);background-size:200% 100%;animation:banner-shine 3s linear infinite}
        .live-dot{animation:live-pulse 2s ease-in-out infinite}
        .ring-pulse{animation:ring-out 0.5s ease-out forwards}
        .cta-shine{position:relative;overflow:hidden}
        .cta-shine::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 40%,rgba(255,255,255,0.2) 50%,transparent 60%);transform:translateX(-100%);pointer-events:none}
        .cta-shine:hover::after{animation:periodic-shimmer 700ms ease-out}
        @media(prefers-reduced-motion:reduce){.hero-primary-cta::after,.cta-shine::after,.pricing-banner-shine,.live-dot{animation:none}}
      `}</style>

      {/* ── Scroll progress bar ────────────────────────────────────────────────── */}
      {!rm && !isMobile && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-[3px] bg-[#8b6914] origin-left z-[60] pointer-events-none"
          style={{ scaleX: scrollYProgress }}
        />
      )}

      {/* ── NAVBAR ────────────────────────────────────────────────────────────── */}
      <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-black/92 backdrop-blur-md border-b border-white/10"
          : "bg-black/80 backdrop-blur-sm"
      }`}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <DLLogoNav scrolled={scrolled} width={32} height={29} />
            <span className="text-xl select-none">
              <span style={{ fontFamily: "Georgia, serif", color: "#faf8f5", fontWeight: 400 }}>Dine</span>
              <span style={{ fontFamily: "Georgia, serif", color: "#c9a030", fontWeight: 700 }}>Links</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {[
              { label: "Features", id: "features" },
              { label: "How it works", id: "how-it-works" },
              { label: "Languages", id: "languages" },
              { label: "Pricing", id: "pricing" },
            ].map(({ label, id }) => (
              <button key={id} type="button" onClick={() => scrollTo(id)}
                className="text-sm transition-colors text-white/70 hover:text-white">
                {label}
              </button>
            ))}
            <Link href="/map" className="text-sm transition-colors text-white/70 hover:text-white">Find a menu</Link>
            <Link href="/contact" className="text-sm transition-colors text-white/70 hover:text-white">Contact</Link>
          </div>

          <div className="flex items-center gap-3">
            {!isLoggedIn && <Link href="/login" className="hidden sm:block text-sm transition-colors text-white/70 hover:text-white">Sign in</Link>}
            <Link href={isLoggedIn ? '/admin' : '/signup'} className="rounded-xl px-4 sm:px-5 py-2 text-sm font-medium hover:opacity-90 transition-opacity bg-[#8b6914] text-white">
              {isLoggedIn ? 'Go to my menu' : 'Start free'}
            </Link>
            {/* Hamburger — mobile only */}
            <button
              type="button"
              className="md:hidden flex flex-col gap-1.5 p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-colors"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-0.5 bg-current transition-all ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-black/98 px-6 py-4 flex flex-col gap-4">
            {[
              { label: "Features", id: "features" },
              { label: "How it works", id: "how-it-works" },
              { label: "Languages", id: "languages" },
              { label: "Pricing", id: "pricing" },
            ].map(({ label, id }) => (
              <button key={id} type="button" onClick={() => { scrollTo(id); setMobileMenuOpen(false); }}
                className="text-sm transition-colors text-white/70 hover:text-white text-left">
                {label}
              </button>
            ))}
            <Link href="/map" onClick={() => setMobileMenuOpen(false)} className="text-sm transition-colors text-white/70 hover:text-white">Find a menu</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-sm transition-colors text-white/70 hover:text-white">Contact</Link>
            {!isLoggedIn && <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="text-sm transition-colors text-white/70 hover:text-white">Sign in</Link>}
            <Link href={isLoggedIn ? '/admin' : '/signup'} onClick={() => setMobileMenuOpen(false)} className="w-full text-center rounded-xl px-4 py-3 text-sm font-semibold bg-[#8b6914] text-white">
              {isLoggedIn ? 'Go to my menu' : 'Start free trial'}
            </Link>
          </div>
        )}
      </nav>

      {/* ── HERO ──────────────────────────────────────────────────────────────── */}
      <section
        className="relative bg-[#faf8f5] pt-10 pb-16 md:pt-16 md:pb-24 lg:min-h-screen lg:flex lg:flex-col lg:justify-center overflow-hidden"
      >
        {/* Floating blobs with parallax */}
        {!rm && !isMobile && (
          <>
            <motion.div
              className="absolute top-20 right-10 w-96 h-96 rounded-full bg-[#8b6914]/5 blur-3xl pointer-events-none"
              style={{ y: blob1Y }}
              animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-20 left-10 w-[500px] h-[500px] rounded-full bg-[#c9a030]/5 blur-3xl pointer-events-none"
              style={{ y: blob2Y }}
              animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            />
          </>
        )}

        <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full flex flex-col items-center text-center lg:flex-row lg:items-center lg:text-left gap-8 lg:gap-16 relative z-10">
          {/* Left column */}
          <motion.div
            className="flex-1 w-full"
            initial={rm ? {} : { opacity: 0, y: isMobile ? 16 : 0, x: isMobile ? 0 : -28 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: rm ? 0 : (isMobile ? 0.3 : 0.7), ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Eyebrow */}
            <p className="text-xs font-bold tracking-[0.2em] text-[#8b6914] uppercase mb-4">
              DIGITAL MENUS FOR MODERN RESTAURANTS
            </p>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#8b6914]/40 bg-[#8b6914]/8 px-4 py-1.5 text-sm text-[#8b6914] font-semibold">
              ✦ 60-day free trial · No credit card required
            </span>

            <motion.h1
              style={{ fontFamily: "Georgia, serif" }}
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-semibold text-[#2c2a26] leading-tight mt-6 max-w-4xl"
              initial={rm ? {} : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: rm ? 0 : 0.7, ease: [0.22, 1, 0.36, 1], delay: rm ? 0 : 0.1 }}
            >
              Your menu, in every guest&apos;s language.
            </motion.h1>

            <p className="text-lg sm:text-xl text-[#6b6560] max-w-xl mt-5 leading-relaxed">
              One QR code. {LANGUAGES.length} languages. Updated in seconds.
            </p>
            <p className="text-sm text-[#6b6560]/80 mt-3 leading-relaxed max-w-lg">
              Whether you&apos;re swapping the soup of the day or rebranding for the season, your menu updates the moment you save. No more outdated PDFs taped to walls. No more printer runs. Just a clean QR code on every table.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap justify-center lg:justify-start">
              <div
                className="relative"
                onMouseEnter={() => setCtaHovered(true)}
                onMouseLeave={() => setCtaHovered(false)}
              >
                <motion.div
                  whileHover={rm ? {} : { scale: 1.03, y: -2 }}
                  whileTap={rm ? {} : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                >
                  <Link
                    href={isLoggedIn ? '/admin' : '/signup'}
                    className="hero-primary-cta bg-[#8b6914] text-white rounded-xl px-7 py-3.5 text-base font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-2"
                  >
                    <span>{isLoggedIn ? 'Go to my menu' : 'Start free — 60 days'}</span>
                    <motion.span
                      animate={ctaHovered && !rm ? { x: 4 } : { x: 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                    >→</motion.span>
                  </Link>
                </motion.div>
                {/* Gold ring pulse on hover */}
                <AnimatePresence>
                  {ctaHovered && !rm && (
                    <motion.span
                      className="absolute inset-0 rounded-xl border-2 border-[#8b6914]/50 pointer-events-none"
                      initial={{ scale: 1, opacity: 0.7 }}
                      animate={{ scale: 1.18, opacity: 0 }}
                      exit={{}}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                  )}
                </AnimatePresence>
              </div>
              <Link href={EXAMPLE_MENU_URL} className="rounded-xl px-7 py-3.5 text-base font-medium border-2 border-[#2c2a26]/20 text-[#2c2a26] hover:bg-[#2c2a26]/5 transition-colors">
                See a real menu →
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-6 flex flex-wrap gap-3 justify-center lg:justify-start">
              {[
                { icon: "🏪", text: "For independent restaurants" },
                { icon: "🌍", text: `${LANGUAGES.length} languages` },
                { icon: "⚡", text: "Live in 30 min" },
                { icon: "💳", text: "No card required" },
              ].map((badge) => (
                <span key={badge.text} className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6b6560] bg-white/80 border border-[#2c2a26]/10 rounded-full px-3 py-1.5">
                  <span>{badge.icon}</span>
                  <span>{badge.text}</span>
                </span>
              ))}
            </div>

            <div className="mt-4 flex gap-5 flex-wrap text-sm text-[#6b6560] justify-center lg:justify-start">
              <span>✓ No setup fee</span>
              <span>✓ Live in 30 minutes</span>
              <span className="font-bold text-[#8b6914]">✓ 60-day free trial</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-[#8b6914] flex items-center gap-2 justify-center lg:justify-start">
              <span className="live-dot inline-block w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
              No credit card required — cancel anytime
            </p>
          </motion.div>

          {/* Right column — phone mockup */}
          <motion.div
            className="flex-1 flex flex-col items-center w-full mt-6 lg:mt-0 py-8"
            initial={rm ? {} : { opacity: 0, y: isMobile ? 16 : 0, x: isMobile ? 0 : 28 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: rm ? 0 : (isMobile ? 0.3 : 0.7), ease: [0.22, 1, 0.36, 1], delay: rm ? 0 : 0.15 }}
          >
            <motion.div
              animate={{ y: [-8, 8] }}
              transition={{
                repeat: Infinity,
                repeatType: "mirror",
                duration: 4.5,
                ease: "easeInOut",
              }}
              style={{
                transformStyle: "preserve-3d",
                paddingTop: 16,
                paddingBottom: 16,
              }}
            >
              <motion.div
                style={{
                  rotateY,
                  rotateX,
                  transformStyle: "preserve-3d",
                  perspective: 1000,
                }}
              >
                <HeroMenuDemo />
              </motion.div>
            </motion.div>
            <p className="hidden lg:block mt-4 text-center text-xs text-[#8b6914]/70">↑ Example menu built with DineLinks</p>
          </motion.div>
        </div>

        {/* ── LANGUAGE STRIP ─────────────────────────────────────────────────── */}
        <LanguageStrip />
      </section>

      {/* ── BEFORE VS AFTER ───────────────────────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div className="text-center mb-14" {...enter()}>
            <p className="text-xs font-semibold tracking-widest text-[#8b6914] uppercase mb-3">WHY GO DIGITAL</p>
            <h2 style={{ fontFamily: "Georgia, serif" }} className="text-4xl sm:text-5xl font-semibold text-[#2c2a26]">
              The old way vs the DineLinks way
            </h2>
            <motion.div className="h-0.5 bg-[#8b6914] mt-4 mx-auto origin-left" style={{ width: 80 }} {...underline()} />
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-6 items-stretch">
            {/* Before */}
            <motion.div
              className="flex-1 rounded-2xl border border-gray-200 p-8 bg-gray-50"
              style={{ filter: 'grayscale(0.6)' }}
              {...(rm ? {} : {
                initial: { opacity: 0, x: -30 },
                whileInView: { opacity: 0.75, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              })}
            >
              <h3 className="font-semibold text-gray-500 text-lg mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gray-400 inline-block" />
                The old way
              </h3>
              <ul className="space-y-3">
                {BEFORE_ITEMS.map((item, i) => (
                  <motion.li
                    key={item}
                    className="flex items-center gap-3 text-gray-500 text-sm"
                    {...(rm ? {} : {
                      initial: { opacity: 0, x: -15 },
                      whileInView: { opacity: 1, x: 0 },
                      viewport: { once: true },
                      transition: { duration: 0.4, delay: 0.1 + i * 0.07 },
                    })}
                  >
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Arrow */}
            <div className="flex items-center justify-center lg:flex-col py-4 lg:py-0">
              <motion.div
                className="text-[#8b6914] text-3xl font-bold lg:rotate-0 rotate-90"
                {...(rm ? {} : {
                  initial: { opacity: 0, scale: 0.5 },
                  whileInView: { opacity: 1, scale: 1 },
                  viewport: { once: true },
                  transition: { duration: 0.5, delay: 0.45, type: 'spring', stiffness: 200 },
                })}
              >→</motion.div>
            </div>

            {/* After */}
            <motion.div
              className="flex-1 rounded-2xl border-2 border-[#8b6914]/30 p-8 bg-[#faf8f5]"
              {...(rm ? {} : {
                initial: { opacity: 0, x: 40 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] },
              })}
            >
              <h3 style={{ fontFamily: "Georgia, serif" }} className="font-semibold text-[#8b6914] text-lg mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#8b6914] inline-block" />
                With DineLinks
              </h3>
              <ul className="space-y-3">
                {AFTER_ITEMS.map((item, i) => (
                  <motion.li
                    key={item}
                    className="flex items-center gap-3 text-[#2c2a26] text-sm font-medium"
                    {...(rm ? {} : {
                      initial: { opacity: 0, x: 15 },
                      whileInView: { opacity: 1, x: 0 },
                      viewport: { once: true },
                      transition: { duration: 0.4, delay: 0.5 + i * 0.07 },
                    })}
                  >
                    <span className="text-[#8b6914] flex-shrink-0">✓</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────────────────────────────── */}
      <section id="features" className="bg-[#faf8f5] py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div {...enter()}>
            <p className="text-xs font-semibold tracking-widest text-[#8b6914] uppercase mb-3">FEATURES</p>
            <h2 style={{ fontFamily: "Georgia, serif" }} className="text-4xl sm:text-5xl font-semibold text-[#2c2a26] max-w-2xl">
              Everything your restaurant needs
            </h2>
            <p className="text-lg text-[#6b6560] max-w-xl mt-4">No technical skills required. Set up in minutes, update in seconds.</p>
            <motion.div className="h-0.5 bg-[#8b6914] mt-4 origin-left" style={{ width: 80 }} {...underline()} />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
            {FEATURES.map((f, i) => (
              <FeatureCard3D key={f.title} feature={f} delay={i * 0.08} rm={rm} />
            ))}
          </div>
        </div>
      </section>

      {/* ── LIVE TRANSLATION DEMO ─────────────────────────────────────────────── */}
      <LiveTranslationDemo rm={rm} />

      {/* ── STATS BAR ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#2c2a26] py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { target: 60,       suffix: "-day", label: "Free trial, no card" },
              { target: 0,        suffix: "",     label: "menu reprints" },
              { target: LANGUAGES.length, suffix: "", label: "Languages supported" },
              { target: "Always", suffix: "",     label: "Up-to-date menu" },
            ].map(({ target, suffix, label }, i) => (
              <motion.div key={label} className="text-center"
                {...(rm ? {} : {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.5, delay: i * 0.1 },
                })}
              >
                <p style={{ fontFamily: "Georgia, serif" }} className="text-4xl font-semibold text-[#c9a030]">
                  <CountUp to={target} />{suffix}
                </p>
                <p className="text-sm text-[#faf8f5]/60 mt-1">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION DIVIDER: dark → white ─────────────────────────────────────── */}
      <SectionDivider from="#2c2a26" to="#ffffff" />

      {/* ── ANALYTICS SECTION ─────────────────────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div className="text-center mb-14" {...enter()}>
            <p className="text-xs font-semibold tracking-widest text-[#8b6914] uppercase mb-3">ANALYTICS</p>
            <h2 style={{ fontFamily: "Georgia, serif" }} className="text-4xl sm:text-5xl font-semibold text-[#2c2a26]">
              Know what your customers love
            </h2>
            <p className="text-lg text-[#6b6560] max-w-2xl mx-auto mt-4">
              Every scan, tap, and language switch is logged. See views over time, unique visitors, most-viewed dishes, peak hours, the languages your guests actually pick, plus their ratings and comments — all in one dashboard.
            </p>
            <motion.div className="h-0.5 bg-[#8b6914] mt-4 mx-auto origin-left" style={{ width: 80 }} {...underline()} />
          </motion.div>

          <motion.div
            className="max-w-4xl mx-auto"
            {...(rm ? {} : { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } })}
          >
            <AnalyticsDemo />
          </motion.div>

          {/* Guest feedback mockup */}
          <motion.div className="max-w-4xl mx-auto mt-6" {...enter(0.1)}>
            <div className="rounded-2xl border border-[#2c2a26]/10 bg-white shadow-sm overflow-hidden">
              <div className="px-5 sm:px-6 py-4 border-b border-[#2c2a26]/8 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#8b6914]" />
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#2c2a26]/60">Guest feedback</h3>
                <span className="ml-auto text-[10px] font-semibold uppercase tracking-wide bg-[#8b6914]/10 text-[#8b6914] px-2 py-0.5 rounded-full">Demo data</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-5 sm:gap-8 p-5 sm:p-6">
                {/* Average rating */}
                <div className="flex flex-col items-center justify-center text-center sm:pr-8 sm:border-r sm:border-[#2c2a26]/8">
                  <p style={{ fontFamily: "Georgia, serif" }} className="text-5xl font-semibold text-[#2c2a26] leading-none">4.6</p>
                  <div className="flex items-center gap-0.5 mt-2">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-4 h-4" fill={i < 4 ? "#8b6914" : "#8b691430"} stroke="none" />
                    ))}
                  </div>
                  <p className="text-xs text-[#6b6560] mt-2">based on 128 responses</p>
                </div>
                {/* Breakdown + comment */}
                <div className="space-y-3">
                  {[{ s: 5, p: 72 }, { s: 4, p: 18 }, { s: 3, p: 7 }, { s: 2, p: 2 }, { s: 1, p: 1 }].map(({ s, p }) => (
                    <div key={s} className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-xs font-medium text-[#6b6560] w-7">
                        {s}<Star className="w-3 h-3" fill="#8b6914" stroke="none" />
                      </span>
                      <div className="flex-1 h-2 rounded-full bg-[#faf8f5] overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${p}%`, background: "linear-gradient(90deg, #8b6914, #c9a030)" }} />
                      </div>
                      <span className="text-xs text-[#6b6560] w-8 text-right">{p}%</span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-[#2c2a26]/8">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="flex items-center gap-0.5">
                        {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-3 h-3" fill="#8b6914" stroke="none" />)}
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wide bg-[#8b6914]/10 text-[#8b6914] px-2 py-0.5 rounded-full">Food</span>
                      <span className="text-[10px] text-[#6b6560]">2 days ago</span>
                    </div>
                    <p className="text-sm text-[#2c2a26]/80 italic">&ldquo;The duck confit was perfect — and seeing the photo on the menu is what sold me on it.&rdquo;</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── ADMIN SHOWCASE ────────────────────────────────────────────────────── */}
      <section className="bg-[#faf8f5] py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div {...enter()}>
            <p className="text-xs font-semibold tracking-widest text-[#8b6914] uppercase mb-3">ADMIN PANEL</p>
            <h2 style={{ fontFamily: "Georgia, serif" }} className="text-4xl font-semibold text-[#2c2a26]">
              Manage everything from one place
            </h2>
            <p className="text-lg text-[#6b6560] max-w-xl mt-4">
              Add dishes, drag to reorder, upload photos, toggle availability, group courses under separate menus, set your theme — all without touching a line of code.
            </p>
            <motion.div className="h-0.5 bg-[#8b6914] mt-4 origin-left" style={{ width: 80 }} {...underline()} />
          </motion.div>

          <motion.div className="max-w-4xl mx-auto mt-14 rounded-2xl overflow-hidden shadow-2xl border border-[#2c2a26]/10 select-none" {...enter(0.1)}>
            {/* Header bar */}
            <div className="relative h-36 overflow-hidden bg-[#1a1816]">
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80" className="absolute inset-0 w-full h-full object-cover" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1816]/90 via-[#1a1816]/55 to-[#1a1816]/25" />
              {/* Desktop branding bottom-left */}
              <div className="absolute bottom-4 left-5 flex flex-col">
                <span className="text-white/50 text-[10px] font-semibold uppercase tracking-widest mb-0.5">Admin Panel</span>
                <div className="flex items-center gap-2">
                  <svg width="20" height="18" viewBox="0 0 44 40" fill="none">
                    <path d="M4 3 L4 37 Q4 37 15 37 Q30 37 30 20 Q30 3 15 3 Z" fill="none" stroke="#c9a030" strokeWidth="2.6" strokeLinejoin="round"/>
                    <line x1="26" y1="3" x2="26" y2="37" stroke="#faf8f5" strokeWidth="2.6" strokeLinecap="round"/>
                    <line x1="26" y1="37" x2="42" y2="37" stroke="#faf8f5" strokeWidth="2.6" strokeLinecap="round"/>
                  </svg>
                  <span style={{ fontFamily: "Georgia, serif" }} className="text-white text-lg font-semibold">The Copper Table</span>
                </div>
              </div>
              {/* Action buttons top-right — trial pill + hamburger menu */}
              <div className="absolute top-3 right-3 flex items-center gap-2">
                <span className="bg-emerald-500/90 text-white text-[11px] px-2.5 py-1.5 rounded-lg font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white opacity-90" />
                  Active
                </span>
                <span className="bg-white/20 text-white text-[11px] px-2.5 py-1.5 rounded-lg border border-white/40 font-medium flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round" />
                    <line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" />
                    <line x1="3" y1="18" x2="21" y2="18" strokeLinecap="round" />
                  </svg>
                  Menu
                </span>
              </div>
            </div>

            {/* Menu tabs — top level */}
            <div className="bg-white border-b border-[#2c2a26]/8 px-4 pt-2.5 flex items-end gap-1 overflow-x-auto">
              <span className="relative text-xs font-bold uppercase tracking-wide text-[#6b6560] px-3 pb-2 flex-shrink-0">Lunch</span>
              <span className="relative text-xs font-bold uppercase tracking-wide text-[#8b6914] px-3 pb-2 flex-shrink-0">
                Dinner
                <span className="absolute left-3 right-3 bottom-0 h-[3px] rounded-full bg-[#8b6914]" />
              </span>
              <span className="text-xs text-[#8b6914]/70 px-3 pb-2 flex-shrink-0 font-medium">+ Add menu</span>
            </div>

            {/* Category tabs — nested under the active menu */}
            <div className="bg-[#faf8f5]/95 border-b border-[#2c2a26]/8 px-4 py-2.5 flex items-center gap-2 overflow-x-auto">
              <span className="bg-white border border-[#2c2a26]/10 text-[#6b6560] text-xs px-4 py-1.5 rounded-xl flex-shrink-0">Appetizers</span>
              <span className="bg-[#8b6914] text-white text-xs font-semibold px-3 py-1.5 rounded-xl flex-shrink-0">Mains</span>
              <span className="bg-white border border-[#2c2a26]/10 text-[#6b6560] text-xs px-4 py-1.5 rounded-xl flex-shrink-0">Desserts</span>
              <span className="border-2 border-dashed border-[#8b6914]/30 text-[#8b6914] text-xs px-3 py-1.5 rounded-xl flex-shrink-0 flex items-center gap-1 font-semibold">
                + Add category
              </span>
              <span className="border border-[#2c2a26]/10 text-[#6b6560] text-xs px-3 py-1.5 rounded-xl flex-shrink-0 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Manage
              </span>
              <div className="flex-1" />
              <span className="bg-[#8b6914] text-white text-xs px-4 py-1.5 rounded-xl flex-shrink-0 font-semibold flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
                Add item to Mains
              </span>
            </div>

            {/* Category note */}
            <div className="mx-4 mt-3 p-3 rounded-xl border border-[#2c2a26]/8 bg-white flex items-center gap-3">
              <div className="flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#6b6560] mb-0.5">Note for &ldquo;Mains&rdquo;</p>
                <p className="text-xs text-[#2c2a26]">All mains served with seasonal vegetables and your choice of starch.</p>
              </div>
              <span className="text-xs bg-[#8b6914]/10 text-[#8b6914] px-3 py-1 rounded-lg font-medium flex-shrink-0">Save note</span>
            </div>

            {/* Item rows */}
            <div className="space-y-2 mx-4 mt-3 mb-4">
              {[
                { name: "Seared Duck Confit", price: "$24.00", desc: "24-hour confit leg, cherry jus, roasted fingerlings", img: CT_STEAK_URL, avail: true },
                { name: "Atlantic Salmon",    price: "$22.00", desc: "Pan-seared fillet, lemon beurre blanc, wilted greens", img: CT_SALMON_URL, avail: false },
                { name: "Crème Brûlée",       price: "$14.00", desc: "Classic vanilla custard, caramelised sugar top", img: CT_DESSERT_URL, avail: true },
              ].map((item) => (
                <div key={item.name} className="flex items-stretch" style={{ opacity: item.avail ? 1 : 0.55 }}>
                  {/* Drag handle — outside card border */}
                  <div className="flex items-center px-1.5 text-[#2c2a26]/20 flex-shrink-0 cursor-grab select-none">
                    <svg width="10" height="16" viewBox="0 0 10 16" fill="currentColor">
                      <circle cx="2.5" cy="2" r="1.5"/><circle cx="7.5" cy="2" r="1.5"/>
                      <circle cx="2.5" cy="8" r="1.5"/><circle cx="7.5" cy="8" r="1.5"/>
                      <circle cx="2.5" cy="14" r="1.5"/><circle cx="7.5" cy="14" r="1.5"/>
                    </svg>
                  </div>
                  {/* Card */}
                  <div className="flex flex-1 bg-white rounded-xl border border-[#2c2a26]/8 overflow-hidden">
                    <img src={item.img} className="w-16 object-cover flex-shrink-0 self-stretch" alt={item.name} />
                    <div className="flex-1 min-w-0 p-3">
                      <div className="flex justify-between items-start gap-2">
                        <span className="font-semibold text-sm text-[#2c2a26]">{item.name}</span>
                        <span className="font-semibold text-sm text-[#8b6914] flex-shrink-0">{item.price}</span>
                      </div>
                      <p className="text-xs text-[#6b6560] mt-0.5 line-clamp-2">{item.desc}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 ${item.avail ? "bg-emerald-50 text-emerald-700" : "bg-[#f3f4f6] text-[#6b7280]"}`}>
                          <span className={`w-1.5 h-1.5 rounded-full inline-block ${item.avail ? "bg-emerald-500" : "bg-gray-400"}`} />
                          {item.avail ? "Available" : "Unavailable"}
                        </span>
                        <span className="text-[10px] border border-[#8b6914]/40 text-[#8b6914] px-2 py-0.5 rounded-full font-medium">Edit</span>
                        <span className="text-[10px] text-red-400 font-medium">Delete</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="bg-[#faf8f5] border-t border-[#2c2a26]/8 px-5 py-2.5 flex items-center justify-between">
              <span className="text-xs text-[#6b6560]">3 items in Mains</span>
              <span className="text-xs text-emerald-600 font-medium">All changes saved ✓</span>
            </div>

          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 max-w-4xl mx-auto">
            {[
              { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />, title: "Drag to reorder", desc: "Sort your menu items and categories in any order with one click" },
              { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />, title: "Toggle availability", desc: "Mark items as unavailable in seconds. They hide from your menu instantly." },
              { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />, title: "Live theme preview", desc: "Change colors and fonts and see your menu update in real time" },
            ].map((item, i) => (
              <motion.div key={item.title} className="text-center" {...enter(i * 0.1)}>
                <svg className="w-5 h-5 text-[#8b6914] mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">{item.icon}</svg>
                <h3 className="text-sm font-semibold text-[#2c2a26] mt-2">{item.title}</h3>
                <p className="text-xs text-[#6b6560] mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────────────────── */}
      <section id="how-it-works" className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <motion.div {...enter()}>
            <p className="text-xs font-semibold tracking-widest text-[#8b6914] uppercase mb-3">HOW IT WORKS</p>
            <h2 style={{ fontFamily: "Georgia, serif" }} className="text-4xl font-semibold text-[#2c2a26]">
              Up and running in 3 steps
            </h2>
            <motion.div className="h-0.5 bg-[#8b6914] mt-4 mx-auto origin-left" style={{ width: 80 }} {...underline()} />
          </motion.div>

          <div className="relative flex flex-col sm:flex-row gap-8 mt-14 max-w-4xl mx-auto">
            <div className="hidden sm:block absolute top-7 left-[calc(16.67%+28px)] right-[calc(16.67%+28px)] h-0.5 bg-[#8b6914]/20 z-0" />
            {STEPS.map((step, i) => (
              <motion.div key={step.num} className="flex-1 text-center relative z-10" {...enter(i * 0.15)}>
                <div className="w-14 h-14 rounded-full border-2 border-[#8b6914] bg-[#8b6914]/8 flex items-center justify-center mx-auto text-[#8b6914] font-serif text-2xl font-semibold">
                  {step.num}
                </div>
                <div className="text-[#8b6914] mx-auto mt-3 flex justify-center">{step.icon}</div>
                <h3 className="font-semibold text-[#2c2a26] mt-3">{step.title}</h3>
                <p className="text-sm text-[#6b6560] leading-relaxed mt-2">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THEMES ────────────────────────────────────────────────────────────── */}
      <section className="bg-[#2c2a26] py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <motion.div {...enter()}>
            <p className="text-xs font-semibold tracking-widest text-[#c9a030] uppercase mb-3">FULLY CUSTOMIZABLE</p>
            <h2 style={{ fontFamily: "Georgia, serif" }} className="text-4xl font-semibold text-[#faf8f5]">Make it yours</h2>
            <p className="text-[#faf8f5]/70 max-w-lg mx-auto mt-4">
              Your menu should look like your restaurant, not a template. Choose any colors, fonts, and upload your own photos.
            </p>
          </motion.div>

          <div className="flex flex-col items-center sm:flex-row sm:justify-center sm:items-stretch gap-6 mt-14 py-8" style={{ perspective: 1200, overflow: "visible", paddingTop: 20, paddingBottom: 20 }}>

            {/* Card 1 — The Harbour House (Coastal seafood) */}
            <motion.div className="w-full sm:w-72 flex-shrink-0" style={{ width: "100%", maxWidth: 320, height: 420, display: "flex", flexDirection: "column", overflow: "visible" }} {...(rm ? {} : { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } })}>
              <motion.div
                style={{ background: "#f4f7fa", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(29,68,112,0.15)", display: "flex", flexDirection: "column", height: "100%" }}
                animate={rm ? {} : { y: [0, -12, 0] }}
                transition={rm ? {} : { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0 }}
              >
                {/* Hero */}
                <div style={{ height: 110, flexShrink: 0, position: "relative", overflow: "hidden" }}>
                  <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(29,68,112,0.88) 0%, rgba(29,68,112,0.2) 60%, transparent 100%)" }} />
                  <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)" }}>
                    <svg width="52" height="52" viewBox="0 0 72 72" fill="none"
                      style={{ margin: "0 auto 6px", display: "block", filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.3))" }}>
                      <circle cx="36" cy="36" r="33" fill="#5b9bd5" opacity="0.55" stroke="#5b9bd5" strokeWidth="2"/>
                      <path d="M14 42 Q20 28 36 26 Q52 28 58 42" stroke="#5b9bd5" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                      <circle cx="36" cy="38" r="8" fill="none" stroke="#5b9bd5" strokeWidth="2.5"/>
                      <line x1="36" y1="30" x2="36" y2="20" stroke="#5b9bd5" strokeWidth="2.5" strokeLinecap="round"/>
                      <path d="M30 24 Q33 20 36 20 Q39 20 42 24" fill="none" stroke="#5b9bd5" strokeWidth="2" strokeLinecap="round"/>
                      <line x1="24" y1="44" x2="48" y2="44" stroke="#5b9bd5" strokeWidth="2.5" strokeLinecap="round"/>
                      <path d="M20 48 Q28 54 36 54 Q44 54 52 48" fill="none" stroke="#5b9bd5" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <p style={{ position: "absolute", bottom: 10, left: 0, right: 0, textAlign: "center", color: "#ffffff", fontSize: 13, fontWeight: 600, margin: 0 }}>The Harbour House</p>
                </div>
                {/* Menu row — top level */}
                <div style={{ padding: "8px 12px 0", display: "flex", gap: 2, background: "#ffffff", flexShrink: 0 }}>
                  {["Lunch", "Dinner"].map((m, i) => (
                    <div key={m} style={{ position: "relative", padding: "0 8px 6px", fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" as const, color: i === 1 ? "#1d4470" : "#8b97a5" }}>
                      {m}
                      {i === 1 && <span style={{ position: "absolute", left: 8, right: 8, bottom: 0, height: 2.5, borderRadius: 999, background: "#1d4470" }} />}
                    </div>
                  ))}
                </div>
                {/* Category pills — nested under the active menu */}
                <div style={{ padding: "8px 12px", display: "flex", gap: 8, background: "#eef3f8", borderBottom: "1px solid #e0e8f0", overflowX: "auto", scrollbarWidth: "none", flexShrink: 0 }}>
                  {["Appetizers", "Mains", "Desserts"].map((cat, i) => (
                    <div key={cat} style={{ padding: "4px 10px", borderRadius: 999, flexShrink: 0, background: i === 1 ? "#1d4470" : "transparent", border: i === 1 ? "1px solid #1d4470" : "1px solid rgba(29,68,112,0.2)", color: i === 1 ? "#ffffff" : "#6b7785", fontSize: 9, fontWeight: 600, letterSpacing: "0.04em" }}>{cat}</div>
                  ))}
                </div>
                {/* Items */}
                <div style={{ padding: "6px 10px 0", flex: 1, overflow: "hidden", maxHeight: 260, position: "relative" }}>
                  {[
                    { name: "Grilled Lobster Tail", price: "$38.00", desc: "Half tail, drawn butter, charred lemon", img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=200&q=80" },
                    { name: "Seared Halibut", price: "$28.00", desc: "Pan-seared fillet, capers, brown butter", img: undefined },
                    { name: "Seafood Linguine", price: "$26.00", desc: "Mussels, prawns, white wine, chilli", img: undefined },
                    { name: "Cedar-Plank Salmon", price: "$27.00", desc: "Maple glaze, seasonal greens", img: undefined },
                  ].map((item, idx) => (
                    <div key={item.name} style={{ display: "flex", gap: 8, padding: "5px 8px", background: "#ffffff", borderRadius: 10, marginBottom: idx < 3 ? 4 : 0, boxShadow: "0 1px 4px rgba(29,68,112,0.08)" }}>
                      {item.img && <img src={item.img} alt={item.name} style={{ width: 48, height: 48, borderRadius: 8, objectFit: "cover", flexShrink: 0 }} />}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 4 }}>
                          <span style={{ fontSize: 12, fontWeight: 600, color: "#1a2535", lineHeight: 1.3 }}>{item.name}</span>
                          <span style={{ fontSize: 12, fontWeight: 700, color: "#1d4470", flexShrink: 0 }}>{item.price}</span>
                        </div>
                        <p style={{ fontSize: 10, color: "#6b7785", margin: "2px 0 0", lineHeight: 1.4 }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 48, background: "linear-gradient(to bottom, transparent, #f4f7fa)", pointerEvents: "none" }} />
                </div>
                {/* Footer */}
                <div style={{ textAlign: "center", padding: "4px 0 8px", flexShrink: 0 }}>
                  <span style={{ fontSize: 9, color: "#1a2535", opacity: 0.3 }}>Powered by DineLinks</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 2 — Izakaya Kura (Japanese, Ember theme) */}
            <motion.div className="w-full sm:w-72 flex-shrink-0" style={{ width: "100%", maxWidth: 320, height: 420, display: "flex", flexDirection: "column", overflow: "visible" }} {...(rm ? {} : { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: 0.1 } })}>
              <motion.div
                style={{ background: "#fdf6f0", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(194,65,12,0.15)", display: "flex", flexDirection: "column", height: "100%" }}
                animate={rm ? {} : { y: [0, -12, 0] }}
                transition={rm ? {} : { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              >
                {/* Hero */}
                <div style={{ height: 110, flexShrink: 0, position: "relative", overflow: "hidden" }}>
                  <img src="https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(28,17,9,0.88) 0%, rgba(28,17,9,0.2) 60%, transparent 100%)" }} />
                  <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)" }}>
                    <svg width="52" height="52" viewBox="0 0 72 72" fill="none"
                      style={{ margin: "0 auto 6px", display: "block", filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.3))" }}>
                      <circle cx="36" cy="36" r="33" fill="#c2410c" opacity="0.9"/>
                      <path d="M44 20 C50 26 50 34 44 40 C40 44 34 46 30 50 C38 48 46 44 50 38 C54 32 52 24 44 20Z" fill="white" opacity="0.9"/>
                      <path d="M28 22 C22 28 22 36 28 42 C32 46 38 48 42 52 C34 50 26 46 22 40 C18 34 20 26 28 22Z" fill="white" opacity="0.5"/>
                      <circle cx="42" cy="26" r="2.5" fill="#c2410c"/>
                      <circle cx="42" cy="26" r="1.5" fill="white"/>
                    </svg>
                  </div>
                  <p style={{ position: "absolute", bottom: 10, left: 0, right: 0, textAlign: "center", color: "#ffffff", fontSize: 13, fontWeight: 600, margin: 0 }}>Izakaya Kura</p>
                </div>
                {/* Category tabs — image style */}
                <div style={{ display: "flex", gap: 12, padding: "10px 12px 8px", background: "#ffffff", borderBottom: "1px solid #f0e8e4", overflowX: "auto", scrollbarWidth: "none", flexShrink: 0 }}>
                  {[
                    { label: "YAKITORI", img: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=100&q=80", active: true },
                    { label: "RAMEN", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=100&q=80", active: false },
                    { label: "SUSHI", img: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=100&q=80", active: false },
                    { label: "GYOZA", img: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=100&q=80", active: false },
                  ].map(cat => (
                    <div key={cat.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, flexShrink: 0 }}>
                      <div style={{ width: 52, height: 52, borderRadius: 13, overflow: "hidden", outline: cat.active ? "2.5px solid #c2410c" : "2px solid #f0e8e4", outlineOffset: cat.active ? 2 : 0 }}>
                        <img src={cat.img} alt={cat.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      <span style={{ fontSize: 8, fontWeight: 700, letterSpacing: "0.06em", color: cat.active ? "#c2410c" : "#7c4a2a" }}>{cat.label}</span>
                    </div>
                  ))}
                </div>
                {/* Category note */}
                <p style={{ fontSize: 10, color: "#7c4a2a", fontStyle: "italic", padding: "5px 12px 2px", margin: 0, flexShrink: 0 }}>All yakitori served with pickled daikon.</p>
                {/* Dietary key */}
                <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "3px 12px 5px", fontSize: 10, color: "#7c4a2a", flexShrink: 0 }}>
                  <span style={{ fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" as const }}>Dietary Key</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 3 }}><Star size={10} /> Chef&apos;s</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 3 }}><WheatOff size={10} /> GF</span>
                </div>
                {/* Items */}
                <div style={{ padding: "4px 10px 0", flex: 1, overflow: "hidden", maxHeight: 260, position: "relative" }}>
                  {[
                    { img: STEAK_IMG, alt: "Chicken Thigh", name: "Chicken Thigh ×3", price: "$14.00", desc: "Binchotan-grilled with tare glaze" },
                    { img: SUSHI_IMG, alt: "Tuna Nigiri", name: "Tuna Nigiri ×3", price: "$15.00", desc: "Premium bluefin, seasoned rice, wasabi" },
                    { img: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=200&q=80", alt: "Gyoza", name: "Gyoza ×5", price: "$11.00", desc: "Pan-fried pork dumplings, ponzu sauce" },
                    { img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&q=80", alt: "Wagyu Ramen", name: "Wagyu Ramen", price: "$22.00", desc: "Rich tonkotsu broth, wagyu slices, soft egg" },
                  ].map((item, idx) => (
                    <div key={item.name} style={{ display: "flex", gap: 8, padding: "5px 8px", background: "#fdf6f0", borderRadius: 10, marginBottom: idx < 3 ? 4 : 0, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
                      <img src={item.img} alt={item.alt} style={{ width: 48, height: 48, borderRadius: 8, objectFit: "cover", flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 4 }}>
                          <span style={{ fontSize: 12, fontWeight: 600, color: "#1c1109", lineHeight: 1.3 }}>{item.name}</span>
                          <span style={{ fontSize: 12, fontWeight: 700, color: "#c2410c", flexShrink: 0 }}>{item.price}</span>
                        </div>
                        <p style={{ fontSize: 10, color: "#7c4a2a", margin: "2px 0 0", lineHeight: 1.4 }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 48, background: "linear-gradient(to bottom, transparent, #fdf6f0)", pointerEvents: "none" }} />
                </div>
                {/* Footer */}
                <div style={{ textAlign: "center", padding: "4px 0 8px", flexShrink: 0 }}>
                  <span style={{ fontSize: 9, color: "#1c1109", opacity: 0.3 }}>Powered by DineLinks</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 3 — Gallant's Bar and Grill (dark, WITH category images) */}
            <motion.div className="w-full sm:w-72 flex-shrink-0" style={{ width: "100%", maxWidth: 320, height: 420, display: "flex", flexDirection: "column", overflow: "visible" }} {...(rm ? {} : { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: 0.2 } })}>
              <motion.div
                style={{ background: "#1f1015", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.25)", width: "100%", display: "flex", flexDirection: "column", height: "100%" }}
                animate={rm ? {} : { y: [0, -12, 0] }}
                transition={rm ? {} : { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
              >
                {/* Hero — real image */}
                <div style={{ position: "relative", height: 110, flexShrink: 0 }}>
                  <img
                    src="https://zqhyeyrbqygisephzvoo.supabase.co/storage/v1/object/public/menu-images/55076091-6fd0-454e-b897-79787b73ccc2/hero/1780496413474.webp"
                    alt="Gallant's Bar and Grill"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(to bottom, rgba(31,16,21,0.2) 0%, rgba(31,16,21,0.75) 100%)"
                  }} />
                  {/* Real logo */}
                  <img
                    src="https://zqhyeyrbqygisephzvoo.supabase.co/storage/v1/object/public/menu-images/55076091-6fd0-454e-b897-79787b73ccc2/logos/1782750397678.webp"
                    alt="Gallant's Bar and Grill logo"
                    style={{
                      position: "absolute", bottom: 30, left: "50%",
                      transform: "translateX(-50%)",
                      width: 60, height: 60,
                      borderRadius: 8, objectFit: "cover",
                    }}
                  />
                  <div style={{
                    position: "absolute", bottom: 10, left: 0, right: 0,
                    textAlign: "center",
                    color: "#f4e8d8",
                    fontFamily: "'Cinzel', Georgia, serif",
                    fontSize: 13, fontWeight: 600,
                    letterSpacing: "0.08em",
                  }}>
                    GALLANT&apos;S BAR AND GRILL
                  </div>
                </div>

                {/* Category pills — text only */}
                <div style={{ padding: "10px 12px 6px", display: "flex", gap: 8, flexShrink: 0, overflowX: "auto", scrollbarWidth: "none" }}>
                  {["Pub Classics", "Sides", "Starters", "Burgers", "Drinks", "Desserts"].map((cat, i) => (
                    <div key={cat} style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: i === 0 ? "rgba(201,165,90,0.2)" : "transparent",
                      border: i === 0 ? "1px solid #c9a55a" : "1px solid rgba(201,165,90,0.2)",
                      color: i === 0 ? "#c9a55a" : "#b8a89c",
                      fontSize: 9, fontWeight: 600,
                      fontFamily: "'Cinzel', Georgia, serif",
                      letterSpacing: "0.04em",
                      whiteSpace: "nowrap" as const,
                    }}>{cat}</div>
                  ))}
                </div>

                {/* Category note */}
                <div style={{ padding: "0 12px 6px", flexShrink: 0 }}>
                  <p style={{ fontSize: 10, color: "#b8a89c", fontStyle: "italic", margin: 0 }}>
                    All mains served with chips, mash or seasonal veg.
                  </p>
                </div>

                {/* Items — real menu items */}
                <div style={{ flex: 1, overflow: "hidden", maxHeight: 260, position: "relative" }}>
                  {[
                    { name: "Beer-Battered Fish & Chips", price: "$15.95", desc: "Hand-battered in-house, chunky chips, tartare",
                      img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&q=80" },
                    { name: "Slow-Cooked Beef Lasagne", price: "$13.95", desc: "12-hour ragu, béchamel, garlic bread",
                      img: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=200&q=80" },
                    { name: "Truffle Mac & Cheese", price: "$13.95", desc: "Three-cheese sauce, black truffle oil",
                      img: "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=200&q=80" },
                    { name: "Sticky Toffee Pudding", price: "$8.95", desc: "Warm sponge, toffee sauce, clotted cream",
                      img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&q=80" },
                  ].map((item, idx) => (
                    <div key={item.name} style={{
                      display: "flex", gap: 10,
                      margin: idx < 3 ? "0 10px 5px" : "0 10px 0",
                      background: "#2c1820",
                      borderRadius: 12,
                      border: "1px solid rgba(201,165,90,0.15)",
                      overflow: "hidden",
                    }}>
                      <img src={item.img} alt={item.name}
                        style={{ width: 56, height: 56, objectFit: "cover", flexShrink: 0 }} />
                      <div style={{ padding: "6px 8px 6px 0", flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 4, alignItems: "flex-start" }}>
                          <span style={{
                            color: "#f4e8d8", fontSize: 11, fontWeight: 600,
                            fontFamily: "'Cinzel', Georgia, serif", lineHeight: 1.3,
                          }}>{item.name}</span>
                          <span style={{ color: "#c9a55a", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                            {item.price}
                          </span>
                        </div>
                        <p style={{ color: "#b8a89c", fontSize: 9, margin: "3px 0 0", lineHeight: 1.4 }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 48, background: "linear-gradient(to bottom, transparent, #1f1015)", pointerEvents: "none" }} />
                </div>

                {/* Footer */}
                <div style={{ textAlign: "center", padding: "6px 0 12px", color: "#b8a89c", fontSize: 9, opacity: 0.5, flexShrink: 0 }}>
                  ⊡ Powered by DineLinks
                </div>
              </motion.div>
            </motion.div>

          </div>

          <p className="text-[#faf8f5]/60 text-sm text-center mt-8">
            Coastal seafood · Japanese izakaya · Bar &amp; grill — your menu, your personality
          </p>
        </div>
      </section>

      {/* ── SECTION DIVIDER: dark → cream ─────────────────────────────────────── */}
      <SectionDivider from="#2c2a26" to="#faf8f5" />

      {/* ── PRICING ───────────────────────────────────────────────────────────── */}
      <section id="pricing" className="bg-[#faf8f5] pt-8 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <motion.div {...enter()}>
            <p className="text-xs font-semibold tracking-widest text-[#8b6914] uppercase mb-3">PRICING</p>
            <h2 style={{ fontFamily: "Georgia, serif" }} className="text-4xl font-semibold text-[#2c2a26]">Simple, honest pricing</h2>
            <p className="text-lg text-[#6b6560] max-w-md mx-auto mt-4">One plan. Everything included. No hidden fees, no commissions on orders.</p>
            <motion.div className="h-0.5 bg-[#8b6914] mt-4 mx-auto origin-left" style={{ width: 80 }} {...underline()} />
          </motion.div>

          <div className="max-w-sm mx-auto mt-14">
            {/* Banner with shine animation */}
            <motion.div
              className="pricing-banner-shine rounded-2xl px-6 py-4 text-center mb-6 shadow-md"
              {...enter(0.05)}
            >
              <p className="text-base font-bold text-white">🎉 <span className="underline underline-offset-2">60-day free trial</span> — no credit card required</p>
              <p className="text-xs text-white/80 mt-1">Start today, pay nothing for 60 days</p>
            </motion.div>

            {/* Pricing card */}
            <motion.div
              className="relative bg-[#2c2a26] rounded-3xl border-2 border-[#8b6914]/50 p-8 text-left"
              {...enter(0.1)}
              whileHover={rm ? {} : {
                rotateY: 3,
                y: -4,
                boxShadow: '0 24px 60px -10px rgba(139,105,20,0.25)',
                transition: { duration: 0.3 }
              }}
              style={{ transformPerspective: 800, transformStyle: 'preserve-3d' }}
            >
              {/* One plan badge */}
              <div className="absolute -top-3 right-6 bg-[#c9a030] text-[#2c2a26] text-xs font-bold px-3 py-1 rounded-full shadow-md">
                Everything included
              </div>

              <p className="text-xs text-[#faf8f5]/50 mb-5">
                One plan. No add-on tiers, no per-scan fees, no commission on what you sell.
              </p>

              <span className="inline-flex rounded-full bg-[#8b6914]/20 text-[#c9a030] text-xs font-semibold px-3 py-1">DineLinks</span>
              <p style={{ fontFamily: "Georgia, serif" }} className="text-5xl font-semibold text-[#faf8f5] mt-4">$25</p>
              <p className="text-sm text-[#faf8f5]/60">/ month</p>
              <p className="text-sm text-[#faf8f5]/60 mt-2">Everything you need to go digital</p>
              <hr className="my-6 border-[#faf8f5]/10" />
              <ul className="space-y-3 text-sm text-[#faf8f5]/80">
                {["Unlimited menus, categories & items","Layered menus (Lunch, Dinner, and more)","13 languages, translated automatically","6 print-ready QR formats — download as PNG","12 curated theme presets + custom colours","Dietary labels & one-tap guest filters","Item availability toggle","Drag-to-reorder items & categories","Live analytics dashboard","Guest ratings & comments","Upload logo & photos"].map((f) => (
                  <li key={f} className="flex items-center gap-2"><span className="text-[#c9a030]">✓</span> {f}</li>
                ))}
              </ul>
              <motion.div
                className="mt-8"
                whileHover={rm ? {} : { scale: 1.02, y: -1 }}
                whileTap={rm ? {} : { scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <Link href={isLoggedIn ? '/admin' : '/signup'} className="block w-full py-3 rounded-xl bg-[#8b6914] text-white font-semibold text-center hover:opacity-90 transition-opacity">
                  {isLoggedIn ? 'Go to my menu →' : 'Get started →'}
                </Link>
              </motion.div>
              <p className="mt-3 text-[#faf8f5]/50 text-xs text-center">No credit card required · 60-day free trial · Cancel anytime</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TRUST METRICS BAR ─────────────────────────────────────────────────── */}
      <section className="bg-[#2c2a26] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { display: "6",  suffix: "",     label: "Print-ready QR formats",       isNum: true,  target: 6  },
              { display: "$0",  suffix: "",     label: "Reprint costs forever",       isNum: false, target: 0  },
              { display: String(LANGUAGES.length), suffix: "", label: "Languages supported", isNum: true, target: LANGUAGES.length },
              { display: "24/7", suffix: "",    label: "Menu editing, anytime",        isNum: false, target: 0 },
            ].map(({ display, suffix, label, isNum, target }, i) => (
              <motion.div
                key={label}
                {...(rm ? {} : {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.5, delay: i * 0.12 },
                })}
              >
                <p style={{ fontFamily: "Georgia, serif" }} className="text-4xl font-semibold text-[#c9a030]">
                  {isNum ? <CountUp to={target} suffix={suffix} /> : display}
                </p>
                <p className="text-sm text-[#faf8f5]/55 mt-1">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION DIVIDER: dark → gold ──────────────────────────────────────── */}
      <SectionDivider from="#2c2a26" to="#8b6914" />

      {/* ── FINAL CTA ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#8b6914] pt-6 pb-28 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <motion.h2
            style={{ fontFamily: "Georgia, serif" }}
            className="text-4xl sm:text-5xl font-semibold text-white"
            {...(rm ? {} : {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, margin: '-100px' },
              transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
            })}
          >
            Ready to go digital?
          </motion.h2>
          <p className="text-2xl font-semibold text-white max-w-md mx-auto mt-5">60-day free trial — no credit card required.</p>
          <motion.div
            className="inline-block mt-10"
            whileHover={rm ? {} : { scale: 1.03, y: -2 }}
            whileTap={rm ? {} : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <Link href={isLoggedIn ? '/admin' : '/signup'} className="cta-shine bg-white text-[#8b6914] font-semibold text-lg px-10 py-4 rounded-xl hover:bg-[#faf8f5] transition-colors shadow-lg inline-block">
              {isLoggedIn ? 'Go to my menu →' : 'Get started →'}
            </Link>
          </motion.div>
          <p className="mt-6 text-white/60 text-sm">No setup fee · Cancel anytime · Live in 30 minutes</p>
        </div>
      </section>

      {/* ── SECTION DIVIDER: gold → dark ──────────────────────────────────────── */}
      <SectionDivider from="#8b6914" to="#2c2a26" />

      {/* ── FOOTER ────────────────────────────────────────────────────────────── */}
      <footer className="bg-[#2c2a26] pt-12 pb-10">
        {/* Animated gold top line */}
        {!rm && (
          <motion.div
            className="h-px w-full mb-0"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, #8b6914 20%, #c9a030 50%, #8b6914 80%, transparent 100%)',
              backgroundSize: '200% 100%',
            }}
            animate={{ backgroundPosition: ['0% center', '200% center'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
        )}

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
          {/* Top row: logo */}
          <div className="pb-10 border-b border-[#faf8f5]/10">
            {/* Logo + tagline */}
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <DLLogoDark width={36} height={33} />
                <span className="text-2xl select-none" style={{ fontFamily: "Georgia, serif", fontWeight: 700 }}>
                  <motion.span
                    style={{ backgroundImage: 'linear-gradient(90deg, #faf8f5, #c9a030, #faf8f5)', backgroundSize: '200% 100%', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}
                    animate={rm ? {} : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                    transition={rm ? {} : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    DineLinks
                  </motion.span>
                </span>
              </div>
              <p className="text-sm text-[#faf8f5]/50 max-w-xs">Beautiful QR menus in {LANGUAGES.length} languages. Update in seconds, no reprinting.</p>
            </div>
          </div>

          {/* Middle row: nav + social */}
          <div className="flex flex-col sm:flex-row items-start justify-between gap-6 py-8 border-b border-[#faf8f5]/10">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#faf8f5]/50">
              <button type="button" onClick={() => scrollTo("features")} className="hover:text-[#faf8f5]/80 transition-colors">Features</button>
              <button type="button" onClick={() => scrollTo("how-it-works")} className="hover:text-[#faf8f5]/80 transition-colors">How it works</button>
              <button type="button" onClick={() => scrollTo("pricing")} className="hover:text-[#faf8f5]/80 transition-colors">Pricing</button>
              <Link href="/contact" className="hover:text-[#faf8f5]/80 transition-colors">Contact</Link>
              <Link href="/privacy" className="hover:text-[#faf8f5]/80 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-[#faf8f5]/80 transition-colors">Terms of Service</Link>
              <Link href="/login" className="hover:text-[#faf8f5]/80 transition-colors">Sign in</Link>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { label: "Instagram", href: "https://www.instagram.com/dinelinks/", icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                )},
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-[#faf8f5]/8 border border-[#faf8f5]/10 flex items-center justify-center text-[#faf8f5]/50 hover:text-[#c9a030] hover:border-[#c9a030]/30 transition-colors"
                  whileHover={rm ? {} : { scale: 1.1, y: -2 }}
                  whileTap={rm ? {} : { scale: 0.95 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Bottom row */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-[#faf8f5]/30">© 2026 DineLinks. All rights reserved.</p>
            <p className="text-xs text-[#faf8f5]/20">Built for the world&apos;s best restaurants.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
