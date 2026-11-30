import { useState } from 'react';
import { Compass, MapPin, Navigation } from 'lucide-react';
import { COPY, Language, ROUTE_NODES, RouteNode } from '../data/avi8Content';

interface RouteNetworkSectionProps {
  lang: Language;
}

export function RouteNetworkSection({ lang }: RouteNetworkSectionProps) {
  const t = COPY[lang].routes;
  const [mode, setMode] = useState<'official' | 'expansion'>('official');
  const [selectedCode, setSelectedCode] = useState<string>('KTI');

  const ktiNode = ROUTE_NODES.find((n) => n.code === 'KTI')!;
  const visibleNodes = ROUTE_NODES.filter((node) => {
    if (node.type === 'hub') return true;
    return mode === 'official' ? node.type === 'official' : node.type === 'expansion';
  });

  const activeNode: RouteNode =
    ROUTE_NODES.find((n) => n.code === selectedCode) || ktiNode;

  const listNodes = ROUTE_NODES.filter((n) =>
    mode === 'official' ? n.type === 'official' : n.type === 'expansion',
  );

  const handleModeChange = (nextMode: 'official' | 'expansion') => {
    setMode(nextMode);
    const first = ROUTE_NODES.find((n) => n.type === nextMode);
    if (first) setSelectedCode(first.code);
  };

  return (
    <section id="routes" className="py-16 md:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-sky-700 mb-2">{t.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">{t.subtitle}</p>
          </div>

          <div
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-auto"
            role="tablist"
            aria-label="Route network filter"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'official'}
              onClick={() => handleModeChange('official')}
              className={`px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'official'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.tabOfficial}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'expansion'}
              onClick={() => handleModeChange('expansion')}
              className={`px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'expansion'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.tabExpansion}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive SVG Asia-Pacific Corridor Map */}
          <div className="lg:col-span-7 bg-[#0B1528] rounded-xl border border-slate-800 p-4 sm:p-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800 text-xs text-slate-300">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 inline-block" />
                  <span>{t.hubLabel} (KTI / SGN)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-sky-400 inline-block" />
                  <span>{mode === 'official' ? t.officialLabel : t.expansionLabel}</span>
                </span>
              </div>
              <span className="font-mono text-slate-400 tabular-nums">EX-KTI CORRIDOR</span>
            </div>

            <div className="relative w-full aspect-[740/520] my-3">
              <svg
                viewBox="0 0 740 520"
                className="w-full h-full select-none"
                role="img"
                aria-label="AVi8 Airways Asia-Pacific Route Map"
              >
                {/* Subtle Latitude / Longitude Aviation Grid */}
                <defs>
                  <pattern id="navGrid" width="74" height="52" patternUnits="userSpaceOnUse">
                    <path
                      d="M 74 0 L 0 0 0 52"
                      fill="none"
                      stroke="rgba(148, 163, 184, 0.1)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="740" height="520" fill="url(#navGrid)" rx="8" />

                {/* Abstract Regional Landmass Silhouettes for Geographic Context */}
                <path
                  d="M 40 160 Q 110 140 155 180 L 175 235 L 220 260 L 255 215 L 330 220 L 385 265 L 445 275 L 472 315 L 420 355 L 395 340 L 375 305 L 330 285 L 280 265 L 210 295 L 155 245 L 95 255 L 40 225 Z"
                  fill="rgba(30, 41, 59, 0.65)"
                  stroke="rgba(71, 85, 105, 0.45)"
                  strokeWidth="1"
                />
                {/* East Asia */}
                <path
                  d="M 380 80 L 535 72 L 560 155 L 515 205 L 445 208 L 385 170 Z"
                  fill="rgba(30, 41, 59, 0.65)"
                  stroke="rgba(71, 85, 105, 0.45)"
                  strokeWidth="1"
                />
                {/* Korea & Japan */}
                <path
                  d="M 605 82 L 635 88 L 628 122 L 605 112 Z M 668 85 L 705 78 L 712 128 L 672 135 Z"
                  fill="rgba(30, 41, 59, 0.65)"
                  stroke="rgba(71, 85, 105, 0.45)"
                  strokeWidth="1"
                />
                {/* Maritime SE Asia & Australia */}
                <path
                  d="M 390 365 L 438 395 L 412 405 L 380 375 Z M 438 432 L 545 445 L 540 468 L 435 456 Z M 558 245 L 592 252 L 585 292 L 555 280 Z M 595 452 L 705 448 L 718 505 L 592 505 Z"
                  fill="rgba(30, 41, 59, 0.65)"
                  stroke="rgba(71, 85, 105, 0.45)"
                  strokeWidth="1"
                />

                {/* Flight Corridors from KTI */}
                {visibleNodes
                  .filter((n) => n.code !== 'KTI')
                  .map((node) => {
                    const isSelected = selectedCode === node.code;
                    const midX = (ktiNode.x + node.x) / 2;
                    const midY = (ktiNode.y + node.y) / 2 - 28;
                    return (
                      <path
                        key={`arc-${node.code}`}
                        d={`M ${ktiNode.x} ${ktiNode.y} Q ${midX} ${midY} ${node.x} ${node.y}`}
                        fill="none"
                        stroke={
                          isSelected
                            ? '#38BDF8'
                            : node.type === 'hub'
                              ? '#F59E0B'
                              : 'rgba(56, 189, 248, 0.35)'
                        }
                        strokeWidth={isSelected ? 2.5 : 1.3}
                        strokeDasharray={node.type === 'expansion' ? '5 4' : undefined}
                      />
                    );
                  })}

                {/* Airport Nodes */}
                {visibleNodes.map((node) => {
                  const isSelected = selectedCode === node.code;
                  const isHub = node.type === 'hub';
                  return (
                    <g
                      key={node.code}
                      onClick={() => setSelectedCode(node.code)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedCode(node.code);
                        }
                      }}
                      aria-label={`${node.code} ${lang === 'ko' ? node.cityKo : node.cityEn}`}
                    >
                      {isSelected && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={14}
                          fill="rgba(56, 189, 248, 0.22)"
                          stroke="#38BDF8"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isHub ? 6.5 : 5}
                        fill={isHub ? '#F59E0B' : isSelected ? '#FFFFFF' : '#38BDF8'}
                        stroke="#0B1528"
                        strokeWidth="1.5"
                      />
                      <text
                        x={node.x + (node.code === 'SGN' ? 10 : -10)}
                        y={node.y + (node.code === 'SGN' ? 14 : -10)}
                        textAnchor={node.code === 'SGN' ? 'start' : 'middle'}
                        className="font-mono text-[11px] font-semibold"
                        fill={isHub ? '#FCD34D' : isSelected ? '#FFFFFF' : '#CBD5E1'}
                      >
                        {node.code}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Corridor Readout */}
            <div className="bg-slate-900/90 border border-slate-700/80 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-sky-400">
                  <Navigation className="w-3.5 h-3.5" />
                  <span>KTI → {activeNode.code}</span>
                  <span>·</span>
                  <span>{lang === 'ko' ? activeNode.countryKo : activeNode.countryEn}</span>
                </div>
                <p className="text-base font-bold text-white mt-0.5">
                  {lang === 'ko' ? activeNode.cityKo : activeNode.cityEn}
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  {lang === 'ko' ? activeNode.noteKo : activeNode.noteEn}
                </p>
              </div>
              <div className="text-xs text-slate-400 shrink-0 font-mono">
                {activeNode.type === 'hub'
                  ? 'BASE HUB'
                  : activeNode.type === 'official'
                    ? 'PUBLISHED ROUTE'
                    : 'CAPA EXPANSION'}
              </div>
            </div>
          </div>

          {/* Route Directory List */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50 rounded-xl border border-slate-200 p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Compass className="w-4 h-4 text-sky-700" />
                  <span>{mode === 'official' ? t.tabOfficial : t.tabExpansion}</span>
                </div>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {listNodes.length} DESTINATIONS
                </span>
              </div>

              <p className="text-xs text-slate-500 mt-3 mb-4">{t.selectHint}</p>

              {/* Base Highlight Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
                {ROUTE_NODES.filter((n) => n.type === 'hub').map((hub) => (
                  <button
                    key={hub.code}
                    type="button"
                    onClick={() => setSelectedCode(hub.code)}
                    className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                      selectedCode === hub.code
                        ? 'bg-amber-50 border-amber-400 text-slate-900'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-amber-700">
                        {hub.code}
                      </span>
                      <MapPin className="w-3.5 h-3.5 text-amber-600" />
                    </div>
                    <div className="text-sm font-semibold mt-1">
                      {lang === 'ko' ? hub.cityKo : hub.cityEn}
                    </div>
                  </button>
                ))}
              </div>

              {/* Filterable Destination Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
                {listNodes.map((node) => {
                  const isActive = selectedCode === node.code;
                  return (
                    <button
                      key={node.code}
                      type="button"
                      onClick={() => setSelectedCode(node.code)}
                      className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-sky-50 border-sky-600 text-slate-900'
                          : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-sky-700">
                          {node.code}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {lang === 'ko' ? node.countryKo : node.countryEn}
                        </span>
                      </div>
                      <div className="text-sm font-semibold mt-1 truncate">
                        {lang === 'ko' ? node.cityKo : node.cityEn}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
              {lang === 'ko'
                ? '※ 2026년 8월 5일 항공 전문 매체 CAPA 보도에 따르면, AVi8 Airways는 동남아 거점 노선 외 한국·일본·중국·인도·호주 및 중동 지역까지 운항 네트워크를 단계적으로 확대할 계획입니다.'
                : 'Note: According to CAPA (Aug 5, 2026), AVi8 Airways plans to expand beyond its core ASEAN network into South Korea, Japan, China, India, Australia, and the Middle East.'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
