import { useState } from 'react';
import { ArrowDownToLine, ArrowUpToLine, ChevronRight, Globe, Menu, X } from 'lucide-react';
import { COPY, Language } from '../data/avi8Content';

interface FloatingSidebarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activeSection: string;
}

export function FloatingSidebar({ lang, onChangeLang, activeSection }: FloatingSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = COPY[lang].sidebar;

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileOpen(false);
  };

  const scrollToBottom = () => {
    const el = document.getElementById('apply');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <>
      {/* Desktop Floating Sidebar (Translucent Glass so background text remains visible) */}
      <aside
        aria-label="Section quick navigation"
        className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end"
      >
        {collapsed ? (
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            className="bg-slate-900/65 backdrop-blur-sm text-white px-3 py-3 rounded-xl shadow-md border border-slate-700/60 flex items-center gap-1.5 text-xs font-semibold hover:bg-slate-900/85 transition-colors cursor-pointer"
            title={lang === 'ko' ? '네비게이션 열기' : 'Expand Navigator'}
          >
            <Menu className="w-4 h-4" />
            <span>NAV</span>
          </button>
        ) : (
          <div className="w-44 bg-white/55 backdrop-blur-sm border border-slate-300/60 rounded-xl shadow-md p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between px-1.5 pb-1.5 border-b border-slate-300/50">
              <button
                type="button"
                onClick={() => onChangeLang(lang === 'ko' ? 'en' : 'ko')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800 hover:text-sky-950 py-1 px-1.5 rounded hover:bg-white/50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang === 'ko' ? 'ENGLISH' : '한국어'}</span>
              </button>
              <button
                type="button"
                onClick={() => setCollapsed(true)}
                className="p-1 text-slate-600 hover:text-slate-900 rounded cursor-pointer"
                aria-label="Minimize sidebar"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Jump to Top */}
            <button
              type="button"
              onClick={scrollToTop}
              className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold bg-slate-900/10 hover:bg-slate-900/20 text-slate-900 transition-colors cursor-pointer"
            >
              <span className="whitespace-nowrap">{t.top}</span>
              <ArrowUpToLine className="w-3.5 h-3.5 text-slate-700" />
            </button>

            {/* Section Tabs */}
            <nav className="flex flex-col gap-0.5 py-1">
              {t.tabs.map((tab, idx) => {
                const isActive = activeSection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => scrollToId(tab.id)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-sky-700/90 text-white'
                        : 'text-slate-800 hover:bg-white/60 hover:text-slate-950'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        isActive ? 'text-sky-100' : 'text-slate-500'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="truncate">{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Jump to Bottom */}
            <button
              type="button"
              onClick={scrollToBottom}
              className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold bg-sky-600/20 hover:bg-sky-600/30 text-sky-950 border border-sky-500/30 transition-colors cursor-pointer"
            >
              <span className="whitespace-nowrap">{t.bottom}</span>
              <ArrowDownToLine className="w-3.5 h-3.5 text-sky-800" />
            </button>
          </div>
        )}
      </aside>

      {/* Mobile Compact Floating Quick Bar (Translucent <= 15% Viewport Cap) */}
      <div className="lg:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-md">
        {mobileOpen && (
          <div className="mb-2 bg-white/80 backdrop-blur-md border border-slate-300/70 rounded-xl shadow-xl p-3 grid grid-cols-2 gap-1.5">
            {t.tabs.map((tab, idx) => {
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => scrollToId(tab.id)}
                  className={`text-left px-3 py-2.5 min-h-[40px] rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-sky-700/90 text-white'
                      : 'bg-white/60 text-slate-800 hover:bg-white/90'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">0{idx + 1}</span>
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="bg-slate-900/70 backdrop-blur-md text-white rounded-xl border border-slate-700/70 shadow-xl px-2 py-1.5 flex items-center justify-between gap-1.5">
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold hover:bg-slate-800/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowUpToLine className="w-3.5 h-3.5" />
            <span>{t.top}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold bg-slate-800/70 hover:bg-slate-700/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            <span>{lang === 'ko' ? '탭 이동' : 'Sections'}</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeLang(lang === 'ko' ? 'en' : 'ko')}
            className="flex items-center justify-center gap-1 px-2.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold text-sky-300 hover:bg-slate-800/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'ko' ? 'EN' : 'KR'}</span>
          </button>

          <button
            type="button"
            onClick={scrollToBottom}
            className="flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold bg-sky-600/90 hover:bg-sky-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.bottom}</span>
            <ArrowDownToLine className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </>
  );
}
