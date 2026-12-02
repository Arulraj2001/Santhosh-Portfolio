import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Target,
  MessageCircle,
  PhoneCall,
  TrendingUp,
  BarChart3,
  Eye,
  LayoutGrid,
  Orbit,
  Sparkles,
  CheckCircle2,
  X,
  MapPin
} from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolioStore } from '../lib/store';
import { AdCampaign, AdCampaignType } from '../types';

const AD_TYPE_META: Record<
  AdCampaignType,
  { label: string; badgeBg: string; badgeText: string; badgeBorder: string; accent: string; icon: React.ReactNode }
> = {
  lead: {
    label: 'Lead Generation Ad',
    badgeBg: 'bg-rose-500/10',
    badgeText: 'text-rose-400',
    badgeBorder: 'border-rose-500/30',
    accent: '#D80027',
    icon: <Target className="w-3.5 h-3.5" />
  },
  message: {
    label: 'Message Ad',
    badgeBg: 'bg-sky-500/10',
    badgeText: 'text-sky-400',
    badgeBorder: 'border-sky-500/30',
    accent: '#0EA5E9',
    icon: <MessageCircle className="w-3.5 h-3.5" />
  },
  call: {
    label: 'Call Placed Ad',
    badgeBg: 'bg-emerald-500/10',
    badgeText: 'text-emerald-400',
    badgeBorder: 'border-emerald-500/30',
    accent: '#10B981',
    icon: <PhoneCall className="w-3.5 h-3.5" />
  }
};

export function AdCampaignShowcase() {
  const { state } = usePortfolioStore();
  const { adCampaigns = [], settings } = state;
  const primaryColor = settings.customColors.primary;

  const [filterType, setFilterType] = useState<'all' | AdCampaignType>('all');
  const [viewMode, setViewMode] = useState<'showcase' | 'grid'>('showcase');
  const [selectedCampaign, setSelectedCampaign] = useState<AdCampaign | null>(null);

  useEffect(() => {
    if (!selectedCampaign) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCampaign(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedCampaign]);

  if (settings.showAdCampaigns === false || !adCampaigns || adCampaigns.length === 0) {
    return null;
  }

  const orbitalCampaigns = adCampaigns.filter((c) => c.adType === 'lead' || c.adType === 'message');
  const callCampaigns = adCampaigns.filter((c) => c.adType === 'call');
  const filteredCampaigns =
    filterType === 'all' ? adCampaigns : adCampaigns.filter((c) => c.adType === filterType);

  // Repeat orbital track items cleanly so the right-to-left loop has seamless coverage on wide screens
  const streamItems =
    orbitalCampaigns.length > 0
      ? [...orbitalCampaigns, ...orbitalCampaigns, ...orbitalCampaigns]
      : [];

  return (
    <section
      id="ad-results"
      className="py-24 relative overflow-hidden bg-[#09090B] border-b border-[#27272A]/80"
    >
      {/* Ambient Radial Glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[780px] h-[360px] blur-[170px] opacity-10 pointer-events-none"
        style={{ backgroundColor: primaryColor }}
      />

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest border border-[#27272A] bg-[#121216] text-[#9E9EA7] mb-3">
              <BarChart3 className="w-3.5 h-3.5" style={{ color: primaryColor }} />
              <span>{settings.sectionContent?.campaignsBadge || 'Meta Ads Manager • Verified Results'}</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white uppercase">
              {settings.sectionContent?.campaignsTitle || 'Live Campaign Performance & ROI'}
            </h2>
            <p className="text-sm text-[#A1A1AA] mt-2 max-w-2xl leading-relaxed">
              {settings.sectionContent?.campaignsSubtitle ||
                'Real Ad Manager numbers across Lead Generation, Messaging Conversations, and Direct Call-Placed campaigns.'}
            </p>
          </div>

          {/* Filter & View Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-full bg-[#121216] border border-[#27272A] text-xs font-mono">
              {(['all', 'lead', 'message', 'call'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setFilterType(type);
                    if (type !== 'all') setViewMode('grid');
                  }}
                  className={`px-3 py-1.5 rounded-full transition-all capitalize ${
                    filterType === type
                      ? 'bg-[#18181F] text-white font-bold shadow border border-[#3F3F46]'
                      : 'text-[#9E9EA7] hover:text-white'
                  }`}
                >
                  {type === 'all'
                    ? `All (${adCampaigns.length})`
                    : type === 'lead'
                    ? 'Lead Ads'
                    : type === 'message'
                    ? 'Message Ads'
                    : 'Call Placed'}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 rounded-full bg-[#121216] border border-[#27272A] text-xs font-mono">
              <button
                onClick={() => {
                  setViewMode('showcase');
                  setFilterType('all');
                }}
                className={`px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 ${
                  viewMode === 'showcase'
                    ? 'bg-[#18181F] text-white font-bold shadow'
                    : 'text-[#9E9EA7] hover:text-white'
                }`}
              >
                <Orbit className="w-3.5 h-3.5" style={{ color: viewMode === 'showcase' ? primaryColor : undefined }} />
                <span>Motion Track</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 ${
                  viewMode === 'grid'
                    ? 'bg-[#18181F] text-white font-bold shadow'
                    : 'text-[#9E9EA7] hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MODE 1: ANIMATED SHOWCASE (Right-to-Left Orbital Spinning + Call-Sonar Spotlight) */}
      {viewMode === 'showcase' ? (
        <div className="space-y-16 relative z-10">
          {/* GROUP A: LEAD & MESSAGE ADS — RIGHT-TO-LEFT ORBITAL ROUND SPINNING TRACK */}
          {streamItems.length > 0 && (
            <div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-[#A1A1AA]">
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: primaryColor }} />
                  <span>Lead & Message Ads • Continuous Right-to-Left Orbital Stream</span>
                </div>
                <span className="hidden sm:inline-block text-[11px] font-mono text-[#71717A]">
                  Hover card to pause & inspect proof
                </span>
              </div>

              <div className="relative overflow-hidden py-4 [mask-image:_linear-gradient(to_right,transparent_0,_black_72px,_black_calc(100%-72px),transparent_100%)]">
                <div
                  className="animate-marquee flex items-stretch gap-6"
                  style={{ animationDuration: `${Math.max(28, (settings.fxSettings?.marqueeSpeed || 35) + 6)}s` }}
                >
                  {streamItems.map((campaign, idx) => {
                    const meta = AD_TYPE_META[campaign.adType] || AD_TYPE_META.lead;
                    const accentColor = campaign.adType === 'lead' ? primaryColor : meta.accent;

                    return (
                      <div
                        key={`orb-${campaign.id}-${idx}`}
                        onClick={() => setSelectedCampaign(campaign)}
                        className="w-[360px] sm:w-[410px] flex-shrink-0 p-5 sm:p-6 rounded-3xl bg-[#121216]/95 border border-[#27272A] hover:border-[#3F3F46] transition-all duration-300 group cursor-pointer relative overflow-hidden flex flex-col justify-between shadow-xl hover:-translate-y-1"
                      >
                        {/* Top glow hairline */}
                        <div
                          className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                          style={{ backgroundColor: accentColor }}
                        />

                        <div>
                          {/* Header Row: Type Pill + Round Spinning Orbital KPI Medallion */}
                          <div className="flex items-start justify-between gap-4 mb-4">
                            <div className="space-y-2 flex-1 min-w-0">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${meta.badgeBg} ${meta.badgeText} ${meta.badgeBorder}`}
                              >
                                {meta.icon}
                                <span>{meta.label}</span>
                              </span>

                              <h3 className="font-display font-extrabold text-lg sm:text-xl text-white leading-snug group-hover:text-primary transition-colors">
                                {campaign.title}
                              </h3>

                              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#9E9EA7]">
                                <MapPin className="w-3 h-3 flex-shrink-0" style={{ color: accentColor }} />
                                <span className="truncate">
                                  {campaign.businessType}
                                  {campaign.location ? ` • ${campaign.location}` : ''}
                                </span>
                              </div>
                            </div>

                            {/* ROUND SPINNING ORBITAL KPI MEDALLION */}
                            <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center">
                              {/* Outer Spinning Gradient Orbital Halo */}
                              <div
                                className="animate-orbit-slow absolute inset-0 rounded-full p-[2px]"
                                style={{
                                  background: `conic-gradient(from 0deg, ${accentColor}, transparent 45%, ${accentColor}99 75%, transparent)`
                                }}
                              >
                                <div className="w-full h-full rounded-full bg-[#121216]" />
                              </div>

                              {/* Inner Counter-Rotating Dashed Ring */}
                              <svg
                                viewBox="0 0 100 100"
                                className="animate-orbit-reverse absolute inset-1.5 w-[88%] h-[88%] pointer-events-none"
                              >
                                <circle
                                  cx="50"
                                  cy="50"
                                  r="45"
                                  fill="none"
                                  stroke={accentColor}
                                  strokeOpacity="0.45"
                                  strokeWidth="1.5"
                                  strokeDasharray="6 6"
                                />
                              </svg>

                              {/* Core KPI Value */}
                              <div className="relative z-10 text-center px-1.5">
                                <span
                                  className="block font-display font-black text-sm leading-tight text-white"
                                  style={{ color: accentColor }}
                                >
                                  {campaign.secondaryOutcomeValue}
                                </span>
                                <span className="block text-[8px] font-mono uppercase tracking-wider text-[#A1A1AA] mt-0.5 leading-tight">
                                  {campaign.secondaryOutcomeLabel}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* 3-KPI Snapshot Bar */}
                          <div className="grid grid-cols-3 gap-2 my-4">
                            <div className="p-2.5 rounded-xl bg-[#18181F] border border-[#27272A]">
                              <span className="text-[9px] font-mono uppercase text-[#9E9EA7] block">Ad Spend</span>
                              <span className="font-mono font-bold text-xs text-white truncate block">
                                {campaign.adSpend}
                              </span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-[#18181F] border border-[#27272A]">
                              <span className="text-[9px] font-mono uppercase text-[#9E9EA7] block">
                                {campaign.primaryResultLabel}
                              </span>
                              <span className="font-mono font-bold text-xs text-white truncate block">
                                {campaign.primaryResultValue}
                              </span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-[#18181F] border border-[#27272A]">
                              <span className="text-[9px] font-mono uppercase text-[#9E9EA7] block">Efficiency</span>
                              <span className="font-mono font-bold text-xs text-emerald-400 truncate block">
                                {campaign.costPerResult}
                              </span>
                            </div>
                          </div>

                          {/* Bullet Highlights */}
                          <ul className="space-y-1.5 mb-3.5">
                            {campaign.highlights.slice(0, 2).map((item, hIdx) => (
                              <li key={hIdx} className="flex items-start gap-2 text-xs text-[#A1A1AA] leading-snug">
                                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: accentColor }} />
                                <span className="line-clamp-2">{item}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Default Inline Meta Ads Manager Proof Screenshot */}
                          {campaign.proofImageUrl && (
                            <div className="relative rounded-2xl overflow-hidden border border-[#27272A] bg-black mb-3.5 group/proof">
                              <img
                                src={campaign.proofImageUrl}
                                alt={`${campaign.title} Meta Ads Manager proof`}
                                className="w-full h-32 sm:h-36 object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none" />
                              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider bg-black/75 backdrop-blur-md text-white border border-white/15">
                                Verified Ad Proof
                              </span>
                              <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-black/80 text-white border border-white/15 opacity-80 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                                <Eye className="w-3 h-3" style={{ color: accentColor }} />
                                <span>Zoom ↗</span>
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Card Footer */}
                        <div className="pt-3 border-t border-[#27272A]/80 flex items-center justify-between text-[11px] font-mono">
                          <span className="text-[#9E9EA7] truncate max-w-[205px]">
                            {campaign.reachOrImpressions || 'Verified Ad Manager Result'}
                          </span>
                          <span className="inline-flex items-center gap-1 text-white font-bold group-hover:underline">
                            <Eye className="w-3.5 h-3.5" style={{ color: accentColor }} />
                            <span>Full Breakdown</span>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* GROUP B: CALL PLACED ADS — SONAR RADAR & COMPARATIVE WAVEFORM SPOTLIGHT */}
          {callCampaigns.length > 0 && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="relative flex h-3 w-3 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
                    Call-Placed Campaigns • High-Velocity Local Call Acquisition
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#71717A]">
                  Concentric Sonar Call Pulse & Cost Efficiency Comparison
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {callCampaigns.map((campaign, idx) => (
                  <motion.div
                    key={campaign.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: idx * 0.15 }}
                    onClick={() => setSelectedCampaign(campaign)}
                    className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#121216] via-[#121216] to-[#0D1A15] border border-emerald-500/25 hover:border-emerald-400/60 transition-all duration-300 group cursor-pointer relative overflow-hidden shadow-2xl"
                  >
                    {/* Animated Ambient Emerald Glow */}
                    <div className="absolute -right-14 -top-14 w-56 h-56 rounded-full bg-emerald-500/10 blur-3xl group-hover:bg-emerald-500/20 transition-colors pointer-events-none" />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
                      {/* Left Content */}
                      <div className="space-y-2 flex-1">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          <PhoneCall className="w-3 h-3 animate-pulse" />
                          <span>Call Placed Ad</span>
                        </div>

                        <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white group-hover:text-emerald-400 transition-colors">
                          {campaign.title}
                        </h3>

                        <p className="text-xs font-mono text-[#9E9EA7]">
                          {campaign.businessType} {campaign.location ? `• ${campaign.location}` : ''}
                        </p>
                      </div>

                      {/* CONCENTRIC SONAR CALL-PULSE RADAR WIDGET */}
                      <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center self-start sm:self-center">
                        <span className="animate-sonar-ring absolute w-20 h-20 rounded-full border border-emerald-400/50 pointer-events-none" />
                        <span className="animate-sonar-ring-delayed absolute w-20 h-20 rounded-full border border-emerald-400/35 pointer-events-none" />
                        <div className="relative z-10 w-20 h-20 rounded-full bg-[#09090B] border-2 border-emerald-500/60 flex flex-col items-center justify-center shadow-[0_0_25px_rgba(16,185,129,0.25)] group-hover:scale-105 transition-transform">
                          <PhoneCall className="w-4 h-4 text-emerald-400 mb-0.5" />
                          <span className="font-display font-black text-sm text-white leading-none">
                            {campaign.primaryResultValue}
                          </span>
                          <span className="text-[8px] font-mono uppercase text-emerald-400 mt-0.5">
                            {campaign.costPerResult}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Animated Comparative Metrics Strip */}
                    <div className="grid grid-cols-3 gap-3 my-5 relative z-10">
                      <div className="p-3 rounded-2xl bg-[#09090B]/70 border border-[#27272A]">
                        <span className="text-[10px] font-mono uppercase text-[#9E9EA7] block">Ad Spend</span>
                        <span className="font-display font-bold text-sm sm:text-base text-white">
                          {campaign.adSpend}
                        </span>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#09090B]/70 border border-[#27272A]">
                        <span className="text-[10px] font-mono uppercase text-[#9E9EA7] block">
                          {campaign.secondaryOutcomeLabel}
                        </span>
                        <span className="font-display font-bold text-sm sm:text-base text-emerald-400">
                          {campaign.secondaryOutcomeValue}
                        </span>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#09090B]/70 border border-[#27272A]">
                        <span className="text-[10px] font-mono uppercase text-[#9E9EA7] block">Volume</span>
                        <span className="font-display font-bold text-sm sm:text-base text-white">
                          {campaign.primaryResultValue}
                        </span>
                      </div>
                    </div>

                    {/* Animated Acoustic Call Equalizer + Highlights */}
                    <div className="space-y-2 mb-4 relative z-10">
                      {campaign.highlights.map((bullet, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2.5 text-xs text-[#D4D4D8] leading-relaxed">
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>

                    {/* Default Inline Meta Ads Manager Proof Screenshot */}
                    {campaign.proofImageUrl && (
                      <div className="relative rounded-2xl overflow-hidden border border-emerald-500/25 bg-black mb-4 z-10">
                        <img
                          src={campaign.proofImageUrl}
                          alt={`${campaign.title} Meta Ads Manager proof`}
                          className="w-full h-36 sm:h-40 object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none" />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider bg-black/75 backdrop-blur-md text-emerald-300 border border-emerald-500/30">
                          Verified Ad Manager Proof
                        </span>
                        <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-black/80 text-white border border-white/15 opacity-80 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                          <Eye className="w-3 h-3 text-emerald-400" />
                          <span>Click to Zoom ↗</span>
                        </span>
                      </div>
                    )}

                    {/* Footer with Animated Waveform Indicator */}
                    <div className="pt-4 border-t border-emerald-500/15 flex items-center justify-between relative z-10">
                      <div className="flex items-center gap-2">
                        <div className="flex items-end gap-1 h-4">
                          {[40, 85, 55, 100, 65, 90, 50].map((h, barIdx) => (
                            <motion.span
                              key={barIdx}
                              animate={{ height: [`${Math.max(25, h - 35)}%`, `${h}%`, `${Math.max(25, h - 35)}%`] }}
                              transition={{
                                duration: 1.4,
                                repeat: Infinity,
                                delay: barIdx * 0.14,
                                ease: 'easeInOut'
                              }}
                              className="w-1 rounded-full bg-emerald-400/80"
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-mono text-[#9E9EA7]">
                          {campaign.reachOrImpressions}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 group-hover:text-white transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect Ad Proof</span>
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* MODE 2: FILTERABLE GRID VIEW */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCampaigns.map((campaign, idx) => {
              const meta = AD_TYPE_META[campaign.adType] || AD_TYPE_META.lead;
              const accentColor = campaign.adType === 'lead' ? primaryColor : meta.accent;

              return (
                <motion.div
                  key={campaign.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  onClick={() => setSelectedCampaign(campaign)}
                  className="p-6 rounded-3xl bg-[#121216] border border-[#27272A] hover:border-[#3F3F46] transition-all cursor-pointer group flex flex-col justify-between relative overflow-hidden shadow-lg"
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: accentColor }}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${meta.badgeBg} ${meta.badgeText} ${meta.badgeBorder}`}
                      >
                        {meta.icon}
                        <span>{meta.label}</span>
                      </span>
                      <span className="text-[11px] font-mono text-[#9E9EA7]">{campaign.adSpend}</span>
                    </div>

                    <h3 className="font-display font-extrabold text-xl text-white group-hover:text-primary transition-colors">
                      {campaign.title}
                    </h3>
                    <p className="text-xs font-mono text-[#9E9EA7] mt-1">
                      {campaign.businessType} {campaign.location ? `• ${campaign.location}` : ''}
                    </p>

                    <div className="grid grid-cols-2 gap-2.5 my-4">
                      <div className="p-3 rounded-2xl bg-[#18181F] border border-[#27272A]">
                        <span className="text-[10px] font-mono uppercase text-[#9E9EA7] block">
                          {campaign.primaryResultLabel}
                        </span>
                        <span className="font-display font-black text-lg text-white">
                          {campaign.primaryResultValue}
                        </span>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#18181F] border border-[#27272A]">
                        <span className="text-[10px] font-mono uppercase text-[#9E9EA7] block">
                          {campaign.secondaryOutcomeLabel}
                        </span>
                        <span className="font-display font-black text-lg" style={{ color: accentColor }}>
                          {campaign.secondaryOutcomeValue}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-1.5 mb-4">
                      {campaign.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#A1A1AA]">
                          <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: accentColor }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Default Inline Meta Ads Manager Proof Screenshot */}
                    {campaign.proofImageUrl && (
                      <div className="relative rounded-2xl overflow-hidden border border-[#27272A] bg-black mb-4">
                        <img
                          src={campaign.proofImageUrl}
                          alt={`${campaign.title} Meta Ads Manager proof`}
                          className="w-full h-36 object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none" />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider bg-black/75 backdrop-blur-md text-white border border-white/15">
                          Verified Ad Proof
                        </span>
                        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-black/80 text-white border border-white/15 opacity-80 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                          <Eye className="w-3 h-3" style={{ color: accentColor }} />
                          <span>Zoom ↗</span>
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#27272A]/80 flex items-center justify-between text-xs font-mono">
                    <span className="text-emerald-400 font-bold">{campaign.costPerResult}</span>
                    <span className="inline-flex items-center gap-1 text-white">
                      <Eye className="w-3.5 h-3.5" style={{ color: accentColor }} />
                      <span>View Proof</span>
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* VERIFIED META ADS PROOF MODAL (Portal above Navbar at z-[100]) */}
      {selectedCampaign &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onClick={() => setSelectedCampaign(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl sm:rounded-3xl bg-[#121216] border border-[#27272A] p-4 sm:p-6 max-h-[90dvh] overflow-y-auto shadow-2xl"
            >
              <button
                onClick={() => setSelectedCampaign(null)}
                className="sticky float-right top-0 z-20 w-8 h-8 rounded-full bg-[#18181F] border border-[#27272A] text-white flex items-center justify-center hover:bg-[#27272A] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 mb-1.5 pr-10">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${
                    AD_TYPE_META[selectedCampaign.adType].badgeBg
                  } ${AD_TYPE_META[selectedCampaign.adType].badgeText} ${
                    AD_TYPE_META[selectedCampaign.adType].badgeBorder
                  }`}
                >
                  {AD_TYPE_META[selectedCampaign.adType].icon}
                  <span>{AD_TYPE_META[selectedCampaign.adType].label}</span>
                </span>
                <span className="text-[11px] font-mono text-[#9E9EA7]">
                  {selectedCampaign.businessType}
                  {selectedCampaign.location ? ` • ${selectedCampaign.location}` : ''}
                </span>
              </div>

              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white mb-3.5 pr-8">
                {selectedCampaign.title}
              </h3>

              {/* 4-Column Metric Breakdown */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-3.5">
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#18181F] border border-[#27272A]">
                  <span className="text-[9px] font-mono uppercase text-[#9E9EA7] block">Ad Spend</span>
                  <span className="font-display font-bold text-sm sm:text-base text-white">
                    {selectedCampaign.adSpend}
                  </span>
                </div>
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#18181F] border border-[#27272A]">
                  <span className="text-[9px] font-mono uppercase text-[#9E9EA7] block">
                    {selectedCampaign.primaryResultLabel}
                  </span>
                  <span className="font-display font-bold text-sm sm:text-base text-white">
                    {selectedCampaign.primaryResultValue}
                  </span>
                </div>
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#18181F] border border-[#27272A]">
                  <span className="text-[9px] font-mono uppercase text-[#9E9EA7] block">Cost Efficiency</span>
                  <span className="font-display font-bold text-sm sm:text-base text-emerald-400">
                    {selectedCampaign.costPerResult}
                  </span>
                </div>
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#18181F] border border-[#27272A]">
                  <span className="text-[9px] font-mono uppercase text-[#9E9EA7] block">
                    {selectedCampaign.secondaryOutcomeLabel}
                  </span>
                  <span className="font-display font-bold text-sm sm:text-base" style={{ color: primaryColor }}>
                    {selectedCampaign.secondaryOutcomeValue}
                  </span>
                </div>
              </div>

              {/* Detailed Bullet Breakdown */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-[#09090B]/80 border border-[#27272A] mb-3.5 space-y-1.5">
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#9E9EA7] flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" style={{ color: primaryColor }} />
                  <span>Verified Campaign Insights</span>
                </p>
                {selectedCampaign.highlights.map((bullet, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#FAFAFA] leading-snug">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-emerald-400" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              {/* Verified Meta Ads Manager Screenshot */}
              {selectedCampaign.proofImageUrl && (
                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#9E9EA7]">
                      Meta Ads Manager Proof Screenshot
                    </p>
                    <a
                      href={selectedCampaign.proofImageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-mono text-white/70 hover:text-white underline"
                    >
                      Open Full Image ↗
                    </a>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-[#27272A] bg-black">
                    <img
                      src={selectedCampaign.proofImageUrl}
                      alt={`${selectedCampaign.title} Meta Ads Manager proof`}
                      className="w-full h-auto object-contain max-h-[210px] sm:max-h-[250px] mx-auto"
                    />
                  </div>
                </div>
              )}

              <button
                onClick={() => setSelectedCampaign(null)}
                className="w-full py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white hover:brightness-110 transition-all"
                style={{ backgroundColor: primaryColor }}
              >
                Close Campaign Breakdown
              </button>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
