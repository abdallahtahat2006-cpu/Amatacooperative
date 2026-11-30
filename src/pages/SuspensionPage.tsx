import React, { useEffect } from 'react';
import { ArrowUpRight, ShieldAlert, Wrench, FileText, Info } from 'lucide-react';
import {
  OPERIX_BRAND,
  OPERIX_SELECTED_WORK,
  getActiveSuspensionReason,
  isPortfolioVisible,
  type SuspensionReasonKey,
} from '../config/suspension';
import './suspension.css';

function ReasonStatusIcon({ reasonKey }: { reasonKey: SuspensionReasonKey }) {
  const sharedClass = 'w-4 h-4 shrink-0';
  switch (reasonKey) {
    case 'SCHEDULED_MAINTENANCE':
      return <Wrench className={`${sharedClass} text-[#2D6A4F]`} aria-hidden="true" />;
    case 'SERVICE_AGREEMENT':
      return <FileText className={`${sharedClass} text-[#1F3A93]`} aria-hidden="true" />;
    case 'CUSTOM':
      return <Info className={`${sharedClass} text-[#1F3A93]`} aria-hidden="true" />;
    case 'OUTSTANDING_PAYMENT':
    default:
      return <ShieldAlert className={`${sharedClass} text-[#F76C5E]`} aria-hidden="true" />;
  }
}

function SuspensionNoticeEmblem() {
  return (
    <div
      className="inline-flex items-center justify-center w-14 h-14 rounded-2xl border border-[#F76C5E]/30 bg-[#F76C5E]/[0.08] shadow-sm"
      aria-hidden="true"
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="14"
          cy="14"
          r="11.25"
          stroke="#1F3A93"
          strokeWidth="1.75"
        />
        <rect x="10.25" y="9" width="2.5" height="10" rx="1.25" fill="#F76C5E" />
        <rect x="15.25" y="9" width="2.5" height="10" rx="1.25" fill="#F76C5E" />
      </svg>
    </div>
  );
}

export const SuspensionPage: React.FC = () => {
  const activeReason = getActiveSuspensionReason();
  const showPortfolio = isPortfolioVisible();
  const isMaintenance = activeReason.key === 'SCHEDULED_MAINTENANCE';

  useEffect(() => {
    const html = document.documentElement;
    html.lang = 'en';
    html.dir = 'ltr';
    html.classList.remove('rtl');
    html.classList.add('ltr');
    html.setAttribute('data-operix-suspension', 'true');
    document.title = `${OPERIX_BRAND.heading} — ${OPERIX_BRAND.name} ${OPERIX_BRAND.subname}`;

    return () => {
      html.removeAttribute('data-operix-suspension');
    };
  }, []);

  const project = OPERIX_SELECTED_WORK.project;
  const hasVerifiedProjectUrl = Boolean(
    project.projectUrl && /^https?:\/\//i.test(project.projectUrl),
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#1F3A93] font-sans antialiased">
      {/* Subtle Architectural Top Accent Bar */}
      <div className="w-full h-1 bg-[#1F3A93] flex">
        <div className="w-28 sm:w-44 h-full bg-[#F76C5E]" />
        <div className="w-16 sm:w-24 h-full bg-[#2D6A4F]" />
      </div>

      {/* Subtle Cool Surface Wash Behind Main Workspace */}
      <div className="flex-1 flex flex-col bg-gradient-to-b from-[#1F3A93]/[0.03] via-[#FFFFFF] to-[#FFFFFF]">
        {/* Top Operix Identity Header */}
        <header className="w-full max-w-5xl mx-auto px-5 sm:px-8 pt-7 sm:pt-10 pb-4">
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#B0B7BC]/50">
            <a
              href={OPERIX_BRAND.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3.5 group focus:outline-none rounded-lg"
              aria-label="Operix Web Studio Official Website"
            >
              <picture className="shrink-0">
                <source srcSet={OPERIX_BRAND.logoWebp} type="image/webp" />
                <img
                  src={OPERIX_BRAND.logoFallback}
                  alt="Operix Logo"
                  width={44}
                  height={44}
                  className="w-10 h-10 sm:w-11 sm:h-11 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </picture>
              <div className="flex flex-col leading-none">
                <span className="text-lg sm:text-xl font-extrabold tracking-[0.14em] text-[#1F3A93]">
                  {OPERIX_BRAND.name}
                </span>
                <span className="mt-1 text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#1F3A93]/70">
                  {OPERIX_BRAND.subname}
                </span>
              </div>
            </a>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#B0B7BC]/70 bg-[#FFFFFF] shadow-sm">
              <span
                className={`w-2 h-2 rounded-full ${
                  isMaintenance ? 'bg-[#2D6A4F]' : 'bg-[#F76C5E]'
                }`}
                aria-hidden="true"
              />
              <span className="text-xs font-semibold tracking-wide text-[#1F3A93]">
                Service Notice
              </span>
            </div>
          </div>
        </header>

        {/* Main Content Container */}
        <main className="flex-1 w-full max-w-5xl mx-auto px-5 sm:px-8 py-6 sm:py-10">
          {/* ═══ MAIN SUSPENSION SCREEN ═══════════════════════════════════ */}
          <section
            aria-labelledby="suspension-heading"
            className="bg-[#FFFFFF] border border-[#B0B7BC]/70 rounded-2xl shadow-[0_16px_44px_-16px_rgba(31,58,147,0.12)] overflow-hidden"
          >
            <div className="p-6 sm:p-10 lg:p-12">
              <div className="max-w-2xl">
                <div className="mb-6">
                  <SuspensionNoticeEmblem />
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2D6A4F] mb-3">
                  {OPERIX_BRAND.name} · {OPERIX_BRAND.subname}
                </p>

                <h1
                  id="suspension-heading"
                  className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#1F3A93] leading-[1.15]"
                >
                  {OPERIX_BRAND.heading}
                </h1>

                <div className="mt-5 space-y-2.5 text-base sm:text-lg leading-relaxed text-[#1F3A93]/85">
                  <p className="font-medium text-[#1F3A93]">
                    {OPERIX_BRAND.supportingText}
                  </p>
                  <p className="text-sm sm:text-base text-[#1F3A93]/75">
                    {OPERIX_BRAND.additionalText}
                  </p>
                </div>
              </div>

              {/* Configurable Reason Card — Displays Strictly Active Reason */}
              <div
                className="mt-8 rounded-xl border border-[#B0B7BC]/65 bg-[#1F3A93]/[0.025] p-5 sm:p-6 relative overflow-hidden"
                role="status"
                aria-live="polite"
              >
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 ${
                    isMaintenance ? 'bg-[#2D6A4F]' : 'bg-[#F76C5E]'
                  }`}
                  aria-hidden="true"
                />

                <div className="pl-2 sm:pl-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <ReasonStatusIcon reasonKey={activeReason.key} />
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#1F3A93]/70">
                      Suspension Reason
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold text-[#1F3A93]">
                    {activeReason.title}
                  </h2>

                  <p className="mt-2 text-sm sm:text-base text-[#1F3A93]/85 leading-relaxed">
                    {activeReason.description}
                  </p>

                  {activeReason.secondaryText ? (
                    <p className="mt-2 text-sm text-[#1F3A93]/75 leading-relaxed">
                      {activeReason.secondaryText}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Prominent Operix CTA */}
              <div className="mt-8 pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href={OPERIX_BRAND.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#1F3A93] hover:bg-[#172C73] text-[#FFFFFF] font-semibold text-sm sm:text-base tracking-wide shadow-[0_8px_20px_-6px_rgba(31,58,147,0.45)] hover:shadow-[0_12px_24px_-6px_rgba(31,58,147,0.55)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>{OPERIX_BRAND.ctaLabel}</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#F76C5E] shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <span className="text-xs sm:text-sm text-[#1F3A93]/65 font-medium">
                  Service provider portal · operixsys.online
                </span>
              </div>
            </div>
          </section>

          {/* ═══ OPERIX SELECTED WORK SHOWCASE ════════════════════════════ */}
          {showPortfolio ? (
            <section
              aria-labelledby="selected-work-heading"
              className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-[#B0B7BC]/55"
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-7">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/[0.09] border border-[#2D6A4F]/25 mb-3">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F]"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2D6A4F]">
                      {OPERIX_SELECTED_WORK.attributionBadge}
                    </span>
                  </div>

                  <h2
                    id="selected-work-heading"
                    className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#1F3A93]"
                  >
                    {OPERIX_SELECTED_WORK.heading}
                  </h2>

                  <p className="mt-2 text-sm sm:text-base text-[#1F3A93]/75 leading-relaxed">
                    {OPERIX_SELECTED_WORK.supportingDescription}
                  </p>
                </div>
              </div>

              {/* Single Featured Project Showcase Card */}
              <article className="bg-[#FFFFFF] border border-[#B0B7BC]/70 rounded-2xl overflow-hidden shadow-[0_10px_30px_-14px_rgba(31,58,147,0.1)] transition-shadow duration-200 hover:shadow-[0_16px_38px_-14px_rgba(31,58,147,0.16)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Genuine Murshid Screenshot Preview */}
                  <div className="lg:col-span-6 bg-[#1F3A93]/[0.035] p-4 sm:p-6 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#B0B7BC]/45">
                    <div className="rounded-xl overflow-hidden border border-[#B0B7BC]/70 bg-[#FFFFFF] shadow-sm">
                      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#B0B7BC]/45 bg-[#1F3A93]/[0.03]">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-[#B0B7BC]" />
                          <span className="w-2 h-2 rounded-full bg-[#B0B7BC]" />
                          <span className="w-2 h-2 rounded-full bg-[#B0B7BC]" />
                        </div>
                        <span className="text-[11px] font-medium text-[#1F3A93]/65 tracking-wide">
                          murshidpoly.com
                        </span>
                      </div>

                      <picture className="block w-full">
                        <source srcSet={project.imageWebp} type="image/webp" />
                        <img
                          src={project.imageFallback}
                          alt={project.imageAlt}
                          width={project.imageWidth}
                          height={project.imageHeight}
                          decoding="async"
                          className="w-full h-auto block"
                        />
                      </picture>
                    </div>
                  </div>

                  {/* Project Narrative & Verified Link */}
                  <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#2D6A4F]">
                          Featured Project
                        </span>
                        <span className="text-[#B0B7BC]" aria-hidden="true">
                          /
                        </span>
                        <span className="text-xs font-semibold text-[#1F3A93]/70">
                          Operix Portfolio
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-[#1F3A93] tracking-tight">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-[#1F3A93]/80 leading-relaxed">
                        {project.description}
                      </p>

                      <p className="mt-4 pt-4 border-t border-[#B0B7BC]/40 text-xs sm:text-sm text-[#1F3A93]/65 leading-relaxed">
                        {project.attributionNote}
                      </p>
                    </div>

                    {hasVerifiedProjectUrl && project.projectUrl ? (
                      <div>
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-xl border border-[#2D6A4F]/45 text-[#2D6A4F] bg-[#FFFFFF] hover:bg-[#2D6A4F] hover:text-[#FFFFFF] hover:border-[#2D6A4F] font-semibold text-sm transition-colors duration-200"
                        >
                          <span>{project.ctaLabel}</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            </section>
          ) : null}
        </main>

        {/* ═══ MINIMAL OPERIX FOOTER ══════════════════════════════════════ */}
        <footer className="w-full max-w-5xl mx-auto px-5 sm:px-8 pt-6 pb-10">
          <div className="pt-8 border-t border-[#B0B7BC]/55 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="flex items-start sm:items-center gap-3.5">
              <picture className="shrink-0 mt-0.5 sm:mt-0">
                <source srcSet={OPERIX_BRAND.logoWebp} type="image/webp" />
                <img
                  src={OPERIX_BRAND.logoFallback}
                  alt="Operix"
                  width={32}
                  height={32}
                  decoding="async"
                  className="w-8 h-8 object-contain"
                />
              </picture>
              <div>
                <div className="flex flex-col leading-none">
                  <span className="text-sm font-extrabold tracking-[0.14em] text-[#1F3A93]">
                    {OPERIX_BRAND.name}
                  </span>
                  <span className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#1F3A93]/70">
                    {OPERIX_BRAND.subname}
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-[#1F3A93]/75">
                  {OPERIX_BRAND.footerTagline}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#1F3A93]/65 font-medium sm:text-right">
              {OPERIX_BRAND.copyright}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default SuspensionPage;
