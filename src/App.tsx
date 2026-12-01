import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Link2,
  MessageSquare,
  Plane,
  Smartphone,
} from 'lucide-react';
import { ApplicationModal } from './components/ApplicationModal';
import { FloatingSidebar } from './components/FloatingSidebar';
import { RouteNetworkSection } from './components/RouteNetworkSection';
import {
  COPY,
  COUNSELORS,
  FFS_IMAGE,
  FLEET_DATA,
  GOOGLE_FORM_URL,
  HERO_IMAGE,
  Language,
  MILESTONES,
} from './data/avi8Content';

function SafeImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`bg-gradient-to-br from-slate-800 via-slate-900 to-sky-950 flex flex-col items-center justify-center p-6 text-slate-300 ${className || ''}`}
      >
        <Plane className="w-10 h-10 text-sky-400 mb-2" />
        <span className="text-xs font-medium text-center max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>('ko');
  const [fleetFilter, setFleetFilter] = useState<'all' | 'passenger' | 'cargo'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = 'AVi8 Airways SEBA Academy';
  }, [lang]);

  useEffect(() => {
    if (window.location.pathname === '/' || window.location.pathname === '') {
      window.history.replaceState(
        null,
        '',
        '/AVi8-Airways-SEBA-Academy' + window.location.search + window.location.hash,
      );
    }
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'career', 'fleet', 'routes', 'simulator', 'fees', 'apply'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filteredFleet = FLEET_DATA.filter((item) => {
    if (fleetFilter === 'all') return true;
    if (fleetFilter === 'passenger') return item.category === 'passenger';
    return item.category === 'cargo' || item.category === 'expansion';
  });

  const handleCopyPhone = async (id: string, phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 lg:pb-0">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#home"
            className="text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            {t.brand}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#career"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.briefing}
            </a>
            <a
              href="#fleet"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.fleet}
            </a>
            <a
              href="#routes"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.routes}
            </a>
            <a
              href="#fees"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.training}
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href="#apply"
              className="px-4 py-2.5 min-h-[40px] inline-flex items-center justify-center rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.apply}
            </a>
          </div>
        </div>
      </header>

      {/* Translucent Floating Sidebar Navigation */}
      <FloatingSidebar lang={lang} onChangeLang={setLang} activeSection={activeSection} />

      <main>
        {/* HERO SECTION — First Officer Priority Briefing + Large Language Switcher */}
        <section id="home" className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 md:pt-8 md:pb-16">
            {/* Large Prominent Language Switcher Bar (Korean / ENGLISH) */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
              <div className="flex flex-col gap-1.5">
                <a
                  href="https://www.avi8airways.com/#home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-4 w-fit"
                >
                  <span>{t.footer.refSite}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <Plane className="w-4 h-4 text-sky-700 shrink-0" />
                  <span className="font-semibold">{t.hero.kicker}</span>
                </div>
              </div>

              <div
                className="inline-flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200"
                role="group"
                aria-label={t.langToggleLabel}
              >
                <button
                  type="button"
                  onClick={() => setLang('ko')}
                  className={`px-5 py-2.5 min-h-[46px] rounded-lg text-sm sm:text-base font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'ko'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {t.koBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-6 py-2.5 min-h-[46px] rounded-lg text-sm sm:text-base font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'en'
                      ? 'bg-sky-700 text-white shadow-sm'
                      : 'text-slate-800 hover:text-sky-800 hover:bg-white/80'
                  }`}
                >
                  {t.enBtn}
                </button>
              </div>
            </div>

            {/* 2-Column Hero Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-slate-900 leading-[1.15] text-balance">
                  {t.hero.title}
                </h1>
                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  {t.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <a
                    href={GOOGLE_FORM_URL || '#apply'}
                    target={GOOGLE_FORM_URL ? '_blank' : undefined}
                    rel={GOOGLE_FORM_URL ? 'noopener noreferrer' : undefined}
                    className="px-6 py-3.5 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-base font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.primaryCta}</span>
                    {GOOGLE_FORM_URL ? (
                      <ExternalLink className="w-4 h-4" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </a>
                  <a
                    href="#fees"
                    className="px-6 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-base font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    {t.hero.secondaryCta}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
                  <SafeImage
                    src={HERO_IMAGE}
                    alt={t.hero.imageCaption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <p className="text-xs sm:text-sm font-medium text-slate-100">
                      {t.hero.imageCaption}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column First Officer Priority KPI Strip */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
                >
                  <span className="text-xs font-semibold text-slate-500">{kpi.label}</span>
                  <div className="mt-2 text-2xl font-bold text-slate-900 font-mono tabular-nums">
                    {kpi.value}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">{kpi.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 01: FIRST OFFICER RECRUITMENT BRIEFING & MILESTONES */}
        <section id="career" className="py-16 md:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-sky-700 mb-2">{t.career.eyebrow}</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                {t.career.title}
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">{t.career.lead}</p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.career.highlights.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-mono font-semibold text-sky-700 mb-2 tabular-nums">
                      0{idx + 1}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Airline Progress Milestones */}
            <div className="mt-12 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-200">
                <h3 className="text-lg font-bold text-slate-900">{t.career.milestonesTitle}</h3>
                <a
                  href="https://www.avi8airways.com/#home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900"
                >
                  <span>avi8airways.com</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MILESTONES.map((m) => (
                  <div key={m.date} className="flex flex-col">
                    <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                      {m.date}
                    </span>
                    <h4 className="mt-1 text-sm font-bold text-slate-900">
                      {lang === 'ko' ? m.titleKo : m.titleEn}
                    </h4>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {lang === 'ko' ? m.descKo : m.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: FLEET ACQUISITION & DELIVERY TIMING */}
        <section id="fleet" className="py-16 md:py-24 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-sky-700 mb-2">{t.fleet.eyebrow}</p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                  {t.fleet.title}
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">{t.fleet.subtitle}</p>
              </div>

              <div
                className="inline-flex flex-wrap items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-auto"
                role="tablist"
                aria-label="Fleet filter"
              >
                {(['all', 'passenger', 'cargo'] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={fleetFilter === key}
                    onClick={() => setFleetFilter(key)}
                    className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      fleetFilter === key
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.fleet.filters[key]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {filteredFleet.map((item) => (
                <article
                  key={item.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-slate-900 overflow-hidden border-b border-slate-200">
                      {item.image ? (
                        <SafeImage
                          src={item.image}
                          alt={item.aircraft}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#0B1528] p-6 flex flex-col justify-between text-white">
                          <div className="flex items-center justify-between text-xs font-mono text-sky-400">
                            <span>WIDEBODY PIPELINE</span>
                            <span>SERENE AIR MOU</span>
                          </div>
                          <svg
                            viewBox="0 0 320 140"
                            className="w-full h-32 my-2"
                            aria-hidden="true"
                          >
                            <line
                              x1="20"
                              y1="110"
                              x2="300"
                              y2="110"
                              stroke="rgba(148,163,184,0.25)"
                              strokeDasharray="4 4"
                            />
                            <path
                              d="M 45 78 L 125 78 L 155 42 L 175 42 L 160 78 L 238 78 L 258 55 L 270 55 L 258 78 L 285 83 Q 295 85 285 90 L 252 93 L 165 93 L 145 108 L 130 108 L 140 93 L 62 93 Q 35 90 45 78 Z"
                              fill="rgba(56,189,248,0.18)"
                              stroke="#38BDF8"
                              strokeWidth="1.8"
                            />
                          </svg>
                          <div className="text-xs font-mono text-slate-300">
                            A330P2F · MEDIUM / LONG-HAUL FREIGHTER
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                        <span>{lang === 'ko' ? item.phaseKo : item.phaseEn}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono font-semibold text-sky-700 tabular-nums">
                          {lang === 'ko' ? item.countKo : item.countEn}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-xl font-bold text-slate-900">{item.aircraft}</h3>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {lang === 'ko' ? item.roleKo : item.roleEn}
                      </p>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {lang === 'ko' ? item.detailKo : item.detailEn}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-white border-t border-slate-200 text-xs text-slate-600 font-medium">
                    {lang === 'ko' ? item.timingKo : item.timingEn}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 overflow-x-auto border border-slate-200 rounded-xl bg-white">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    {t.fleet.tableHeaders.map((head) => (
                      <th key={head} className="py-3.5 px-5">
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {FLEET_DATA.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-4 px-5 font-medium text-slate-700">
                        {lang === 'ko' ? row.phaseKo : row.phaseEn}
                      </td>
                      <td className="py-4 px-5 font-bold text-slate-900">{row.aircraft}</td>
                      <td className="py-4 px-5 font-mono font-semibold text-sky-700 tabular-nums">
                        {lang === 'ko' ? row.countKo : row.countEn}
                      </td>
                      <td className="py-4 px-5 text-slate-600">
                        {lang === 'ko' ? row.timingKo : row.timingEn}
                      </td>
                      <td className="py-4 px-5 text-slate-700">
                        {lang === 'ko' ? row.roleKo : row.roleEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 03: ROUTE NETWORK & EXPANSION MARKETS */}
        <RouteNetworkSection lang={lang} />

        {/* MID-PAGE OFFICIAL WEBSITE REFERENCE LINK */}
        <div className="bg-slate-100 border-t border-slate-200 py-5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
              <Link2 className="w-4 h-4 text-sky-700 shrink-0" />
              <span>
                {lang === 'ko'
                  ? 'AVi8 Airways 공식 항공사 웹사이트 안내'
                  : 'AVi8 Airways Official Airline Website'}
              </span>
            </div>
            <a
              href="https://www.avi8airways.com/#home"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-white border border-slate-300 hover:border-sky-600 text-sm font-semibold text-sky-700 hover:text-sky-900 transition-colors w-fit whitespace-nowrap shrink-0"
            >
              <span>avi8airways.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* SECTION 04: FFS SIMULATOR TRAINING CENTER */}
        <section id="simulator" className="py-16 md:py-24 bg-[#0B1528] text-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-semibold text-sky-400 mb-2">{t.simulator.eyebrow}</p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
                  {t.simulator.title}
                </h2>
                <p className="mt-4 text-base text-slate-300 leading-relaxed">
                  {t.simulator.subtitle}
                </p>

                <div className="mt-8 space-y-4">
                  {t.simulator.stages.map((stage) => (
                    <div
                      key={stage.step}
                      className="bg-slate-900/80 border border-slate-800 rounded-xl p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-white">{stage.step}</h3>
                        <span className="text-xs font-mono text-sky-400">{stage.meta}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">{stage.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[300px] sm:min-h-[380px] rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
                  <SafeImage
                    src={FFS_IMAGE}
                    alt={t.simulator.imageCaption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xs font-mono text-sky-300 mb-1">
                      LEVEL-D FULL FLIGHT SIMULATOR
                    </p>
                    <p className="text-sm font-medium text-white">{t.simulator.imageCaption}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05: TRAINING STRUCTURE & COMPENSATION GUIDELINES (No fee amounts disclosed publicly) */}
        <section id="fees" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-sky-700 mb-2">{t.fees.eyebrow}</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                {t.fees.title}
              </h2>
            </div>

            <div className="mt-8 bg-white border border-sky-200 rounded-xl p-6 sm:p-8 shadow-sm">
              <p className="text-lg sm:text-xl font-bold text-slate-900 leading-snug text-balance">
                {t.fees.noticeHeadline}
              </p>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{t.fees.noticeSub}</p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {t.fees.cards.map((card, idx) => (
                  <div
                    key={card.label}
                    className={`rounded-xl p-5 border ${
                      idx === 0
                        ? 'bg-slate-900 text-white border-slate-800'
                        : 'bg-slate-50 text-slate-900 border-slate-200'
                    }`}
                  >
                    <div
                      className={`text-xs font-semibold ${
                        idx === 0 ? 'text-sky-300' : 'text-slate-500'
                      }`}
                    >
                      {card.label}
                    </div>
                    <div className="mt-2 text-xl sm:text-2xl font-bold">{card.value}</div>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        idx === 0 ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {card.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 06: SMS COUNSELING -> ELIGIBILITY REQUIREMENTS -> CONSULTATION APPLICATION LINK */}
        <section id="apply" className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <p className="text-sm font-semibold text-sky-700 mb-2">{t.apply.eyebrow}</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                {t.apply.title}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">{t.apply.subtitle}</p>
            </div>

            {/* 1. Direct SMS Counseling Cards */}
            <div className="mb-8">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-4">
                <Smartphone className="w-4 h-4 text-sky-700" />
                <span>{t.apply.smsSectionTitle}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {COUNSELORS.map((c) => {
                  const smsBody = lang === 'ko' ? c.smsBodyKo : c.smsBodyEn;
                  const smsUrl = `sms:${c.phoneRaw}?body=${encodeURIComponent(smsBody)}`;
                  const isCopied = copiedId === c.id;

                  return (
                    <div
                      key={c.id}
                      className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
                    >
                      <div>
                        <div className="text-xs font-medium text-slate-500">
                          {lang === 'ko' ? c.roleKo : c.roleEn}
                        </div>
                        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-xl font-bold text-slate-900">
                            {lang === 'ko' ? c.nameKo : c.nameEn}
                          </h3>
                          <a
                            href={smsUrl}
                            className="font-mono text-lg font-bold text-sky-700 hover:text-sky-900 underline decoration-sky-300 underline-offset-4 tabular-nums"
                          >
                            {c.phoneDisplay}
                          </a>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <a
                          href={smsUrl}
                          className="flex-1 px-5 py-3 min-h-[46px] rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>{t.apply.smsBtn}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopyPhone(c.id, c.phoneDisplay)}
                          className="px-4 py-3 min-h-[46px] rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {isCopied ? (
                            <Check className="w-4 h-4 text-sky-700" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                          <span>{isCopied ? t.apply.copiedBtn : t.apply.copyBtn}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Eligibility Requirements (Between SMS Counseling and Application Link) */}
            <div className="mb-8 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-4">{t.apply.eligibilityTitle}</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {t.apply.eligibilityItems.map((req) => (
                  <li
                    key={req}
                    className="bg-white border border-slate-200 rounded-lg px-4 py-3.5 flex items-center gap-3 text-sm font-semibold text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sky-700 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Consultation Application Link (Concise, no verbose Google Form wording) */}
            <div className="bg-[#0B1528] text-white rounded-xl border border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <Link2 className="w-5 h-5 text-sky-400 shrink-0" />
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {t.apply.formLinkLabel}
                </h3>
              </div>

              <div className="shrink-0">
                {GOOGLE_FORM_URL ? (
                  <a
                    href={GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-8 py-4 min-h-[52px] rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-base font-bold inline-flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap"
                  >
                    <span>{t.apply.formLinkBtn}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="w-full sm:w-auto px-8 py-4 min-h-[52px] rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-base font-bold inline-flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>{t.apply.formLinkBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer with SEBA Academy Credit */}
      <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="text-lg font-extrabold text-white tracking-tight">{t.brand}</div>
            <p className="mt-1.5 text-xs text-slate-400">
              <a
                href="https://www.avi8airways.com/#home"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-2"
              >
                {t.footer.refSite}
              </a>
            </p>
          </div>

          <div className="text-left md:text-right">
            <p className="text-sm font-bold text-white">{t.footer.author}</p>
            <p className="mt-1 text-xs text-slate-500">{t.footer.rights}</p>
          </div>
        </div>
      </footer>

      <ApplicationModal open={modalOpen} onClose={() => setModalOpen(false)} lang={lang} />
    </div>
  );
}
