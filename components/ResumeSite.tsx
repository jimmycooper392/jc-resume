"use client";

import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import {
  CASE_STUDIES,
  CHART_DATA,
  PLAIN_TEXT_RESUME,
  SKILLS_DATA,
  type CaseStudyCategory,
  type ChartMetricKey,
  type SkillCategoryKey,
} from "@/data/resumeData";
import { PortraitIllustration } from "./PortraitIllustration";
import { AuditModal, ResumeModal } from "./ResumeModals";

const FOCUS_OPTIONS = [
  { value: "Technical Site Audit", label: "Technical Site Audit" },
  { value: "Programmatic SEO", label: "Programmatic SEO" },
  { value: "Core Web Vitals", label: "Core Web Vitals" },
  { value: "Next.js / CMS Migration", label: "Site Migration" },
];

const CASE_FILTERS: { key: CaseStudyCategory; label: string }[] = [
  { key: "all", label: "All Projects (5)" },
  { key: "technical", label: "Technical & Migrations" },
  { key: "programmatic", label: "Programmatic & Content" },
  { key: "automation", label: "Python & International" },
];

const CHART_TABS: { key: ChartMetricKey; label: string }[] = [
  { key: "traffic", label: "Organic Traffic" },
  { key: "cwv", label: "Core Web Vitals" },
  { key: "crawl", label: "Crawl Efficiency" },
];

const SKILL_TABS: { key: SkillCategoryKey; label: string }[] = [
  { key: "technical", label: "Technical SEO" },
  { key: "content", label: "Content & On-Page SEO" },
  { key: "authority", label: "Off-Page & Authority" },
  { key: "analytics", label: "Analytics, Code & SEO Software" },
];

export function ResumeSite() {
  const [activeMetric, setActiveMetric] = useState<ChartMetricKey>("traffic");
  const [activeCaseFilter, setActiveCaseFilter] = useState<CaseStudyCategory>("all");
  const [activeSkillCategory, setActiveSkillCategory] = useState<SkillCategoryKey>("technical");

  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState("Copied to clipboard!");
  const [toastMounted, setToastMounted] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const toastHideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastUnmountTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [inlineDomain, setInlineDomain] = useState("");
  const [inlineEmail, setInlineEmail] = useState("");
  const [selectedFocus, setSelectedFocus] = useState<string[]>(["Technical Site Audit"]);
  const [auditPreview, setAuditPreview] = useState<{ header: string; items: string[] } | null>(
    null
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setResumeModalOpen(false);
        setAuditModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (toastHideTimer.current) clearTimeout(toastHideTimer.current);
      if (toastUnmountTimer.current) clearTimeout(toastUnmountTimer.current);
    };
  }, []);

  const showToast = (message: string) => {
    if (toastHideTimer.current) clearTimeout(toastHideTimer.current);
    if (toastUnmountTimer.current) clearTimeout(toastUnmountTimer.current);

    setToastMessage(message);
    setToastMounted(true);
    requestAnimationFrame(() => setToastVisible(true));

    toastHideTimer.current = setTimeout(() => {
      setToastVisible(false);
      toastUnmountTimer.current = setTimeout(() => setToastMounted(false), 300);
    }, 2800);
  };

  const copyText = async (text: string, label: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const tempInput = document.createElement("input");
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      showToast(label);
    } catch {
      showToast(label);
    }
  };

  const downloadTextResume = () => {
    const blob = new Blob([PLAIN_TEXT_RESUME], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Jimmy_Copper_SEO_Resume.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Resume downloaded!");
  };

  const toggleFocusArea = (value: string) => {
    setSelectedFocus((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleInlineAuditSubmit = (e: FormEvent) => {
    e.preventDefault();
    const domain = inlineDomain.trim();
    if (!domain) return;

    const items = [
      `Crawl & indexation diagnostics via Screaming Frog & GSC logs for ${domain}`,
      ...(selectedFocus.length > 0
        ? selectedFocus.map((c) => `Priority module: ${c} roadmap & quick-win scorecard`)
        : ["Full-funnel organic opportunity sizing"]),
      "Consultation brief queued — Jimmy will reply from jimmy.copper@email.com",
    ];

    setAuditPreview({
      header: `Audit Blueprint for ${domain}`,
      items,
    });
    showToast(`Audit request logged for ${domain}!`);
  };

  const currentChart = CHART_DATA[activeMetric];
  const filteredCases =
    activeCaseFilter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeCaseFilter);
  const currentSkill = SKILLS_DATA[activeSkillCategory];

  return (
    <>
      {/* Toast Notification */}
      {toastMounted && (
        <div
          className={`fixed bottom-5 right-5 z-50 transform transition-all duration-300 ${
            toastVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <div className="bg-navy-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 flex items-center gap-3 text-sm font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-parchment/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-navy-900 text-parchment flex items-center justify-center font-mono font-bold text-sm tracking-tight group-hover:bg-emerald-600 transition-colors">
              JC
            </div>
            <div>
              <span className="font-bold text-navy-900 tracking-tight block leading-none">
                Jimmy Copper
              </span>
              <span className="text-[11px] font-mono text-slate-500">jimmycopperseo.in</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700">
            <a href="#impact" className="hover:text-navy-900 transition-colors">
              Impact &amp; Metrics
            </a>
            <a href="#case-studies" className="hover:text-navy-900 transition-colors">
              Case Studies
            </a>
            <a href="#experience" className="hover:text-navy-900 transition-colors">
              Experience
            </a>
            <a href="#skills" className="hover:text-navy-900 transition-colors">
              Tech Stack
            </a>
            <a href="#education" className="hover:text-navy-900 transition-colors">
              Education
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setResumeModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-navy-900 bg-white border border-slate-300 hover:border-navy-900 transition-colors cursor-pointer"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Resume
            </button>
            <button
              type="button"
              onClick={() => setAuditModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-navy-900 hover:bg-emerald-700 transition-colors shadow-sm cursor-pointer"
            >
              <span>Book SEO Audit</span>
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-10 pb-14 md:pt-16 md:pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                <span>Available for Advisory &amp; Senior SEO Roles</span>
                <span className="text-emerald-400">•</span>
                <span className="font-mono text-emerald-700">Mangaluru, KA, India</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-navy-900 leading-[1.1]">
                  Jimmy Copper
                </h1>
                <p className="text-xl sm:text-2xl font-semibold text-amber-600">
                  Senior Technical &amp; Growth SEO Specialist
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                Data-driven SEO Specialist with{" "}
                <strong className="font-semibold text-navy-900">6+ years of experience</strong>{" "}
                scaling organic search traffic, qualified leads, and domain authority for B2B SaaS
                and high-volume e-commerce brands across Indian and global markets. Deep expertise
                in technical site audits, programmatic SEO, Core Web Vitals optimization, and LLM
                search visibility.
              </p>

              {/* Contact Pills */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => copyText("jimmy.copper@email.com", "Email copied!")}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:border-navy-900 text-xs sm:text-sm font-medium text-navy-900 transition-all shadow-xs cursor-pointer"
                  title="Click to copy email"
                >
                  <svg
                    className="w-4 h-4 text-amber-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>jimmy.copper@email.com</span>
                </button>

                <button
                  type="button"
                  onClick={() => copyText("+91 98450 71294", "Phone number copied!")}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:border-navy-900 text-xs sm:text-sm font-medium text-navy-900 transition-all shadow-xs cursor-pointer"
                  title="Click to copy phone"
                >
                  <svg
                    className="w-4 h-4 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>+91 98450 71294</span>
                </button>

                <a
                  href="https://linkedin.com/in/jimmycopper"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:border-navy-900 text-xs sm:text-sm font-medium text-navy-900 transition-all shadow-xs"
                >
                  <svg className="w-4 h-4 text-blue-700" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>

              {/* Primary CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => setAuditModalOpen(true)}
                  className="ink-border-sm px-6 py-3.5 rounded-xl bg-navy-900 text-white font-semibold text-sm flex items-center gap-2 hover:bg-navy-800 cursor-pointer"
                >
                  <span>Request Technical SEO Audit</span>
                  <svg
                    className="w-4 h-4 text-amber-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(true)}
                  className="ink-border-sm px-5 py-3.5 rounded-xl bg-white text-navy-900 font-semibold text-sm flex items-center gap-2 hover:bg-parchmentDark cursor-pointer"
                >
                  <svg
                    className="w-4 h-4 text-navy-900"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <span>View / Download Resume</span>
                </button>
              </div>
            </div>

            {/* Right Portrait Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="ink-border bg-[#F5EFE6] rounded-3xl p-5 sm:p-6 max-w-sm w-full relative">
                {/* Top Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-md bg-navy-900 text-parchment font-mono text-[11px] font-semibold tracking-wider uppercase">
                    SEO ARCHITECT
                  </span>
                  <span className="text-xs font-mono text-slate-600 flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Mangaluru, IN
                  </span>
                </div>

                <div className="relative rounded-2xl overflow-hidden bg-[#F7F1E5] border-2 border-navy-900 aspect-square flex items-end justify-center shadow-inner">
                  <PortraitIllustration />
                </div>

                {/* Caption & Quick Stats Footer inside Portrait Card */}
                <div className="mt-4 pt-3 border-t border-slate-300/80 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-navy-900">6+ Years in Organic Search</p>
                    <p className="text-slate-600">B2B SaaS &amp; Enterprise E-Commerce</p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-mono font-semibold">
                    <span>GA4</span>
                    <span>•</span>
                    <span>GSC</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Impact Metrics Banner */}
          <div id="impact" className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <div className="ink-border-sm bg-white rounded-2xl p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Organic Growth
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                  YoY
                </span>
              </div>
              <p className="text-3xl font-extrabold text-navy-900 tracking-tight">+145%</p>
              <p className="text-xs text-slate-600 mt-1">Non-branded traffic (110K → 270K/mo)</p>
            </div>

            <div className="ink-border-sm bg-white rounded-2xl p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Attributed Pipeline
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold">
                  9 Mos
                </span>
              </div>
              <p className="text-3xl font-extrabold text-navy-900 tracking-tight">₹11.5 Cr</p>
              <p className="text-xs text-slate-600 mt-1">~$1.4M via 650+ programmatic pages</p>
            </div>

            <div className="ink-border-sm bg-white rounded-2xl p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Site Migration
                </span>
                <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                  Next.js
                </span>
              </div>
              <p className="text-3xl font-extrabold text-navy-900 tracking-tight">99%</p>
              <p className="text-xs text-slate-600 mt-1">
                Ranking retention; 14K+ redirect chains cut
              </p>
            </div>

            <div className="ink-border-sm bg-white rounded-2xl p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Core Web Vitals
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                  INP / LCP
                </span>
              </div>
              <p className="text-3xl font-extrabold text-navy-900 tracking-tight">94%</p>
              <p className="text-xs text-slate-600 mt-1">Mobile pass rate (up from 38%)</p>
            </div>
          </div>
        </section>

        {/* Interactive Growth & CWV Analytics Dashboard + Case Studies */}
        <section id="case-studies" className="py-14 md:py-20 bg-white border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-amber-600">
                  Proof of Execution
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mt-1">
                  SEO Impact &amp; Case Studies
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-md">
                Explore real-world organic growth benchmarks, technical migrations, and automation
                scripts built for high-growth teams.
              </p>
            </div>

            {/* Interactive Visualization Panel */}
            <div className="ink-border bg-parchment rounded-2xl p-6 sm:p-8 mb-12">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div>
                  <h3 className="text-lg font-bold text-navy-900">{currentChart.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{currentChart.subtitle}</p>
                </div>

                {/* Metric Toggle */}
                <div className="inline-flex p-1 rounded-xl bg-white border border-slate-300 self-start">
                  {CHART_TABS.map((tab) => {
                    const isActive = activeMetric === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveMetric(tab.key)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          isActive
                            ? "bg-navy-900 text-white"
                            : "text-slate-700 hover:text-navy-900"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bar Chart Canvas */}
              <div className="mt-8">
                <div className="grid grid-cols-5 gap-3 sm:gap-6 items-end h-52 pt-6 px-2 sm:px-6 border-b-2 border-navy-900">
                  {currentChart.bars.map((bar) => (
                    <div key={bar.label} className="flex flex-col items-center justify-end h-full">
                      <span className="font-mono text-xs sm:text-sm font-extrabold text-navy-900 mb-2">
                        {bar.value}
                      </span>
                      <div
                        className={`w-full max-w-[68px] ${bar.color} rounded-t-xl border-x-2 border-t-2 border-navy-900 chart-bar`}
                        style={{ height: bar.height }}
                      />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-5 gap-3 sm:gap-6 text-center mt-3 px-2 sm:px-6">
                  {currentChart.bars.map((bar) => (
                    <div
                      key={bar.label}
                      className="text-[11px] sm:text-xs font-medium text-slate-600 leading-tight"
                    >
                      {bar.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Category Filter Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                {CASE_FILTERS.map((filter) => {
                  const isActive = activeCaseFilter === filter.key;
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={() => setActiveCaseFilter(filter.key)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-navy-900 text-white"
                          : "bg-parchment text-slate-700 border border-slate-300 hover:border-navy-900"
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Case Studies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCases.map((item) => (
                <article
                  key={item.id}
                  className="ink-border-sm bg-parchment rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-md bg-white border border-slate-300 font-mono text-[11px] font-semibold text-navy-900">
                        {item.badge}
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                        {item.metric}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-amber-700 mb-1">{item.company}</p>
                    <h3 className="text-lg font-bold text-navy-900 leading-snug mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-200/80 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-white text-slate-600 font-mono text-[11px] border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Timeline Section */}
        <section id="experience" className="py-14 md:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-amber-600">
              Career Trajectory
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mt-1">
              Work Experience
            </h2>
          </div>

          <div className="relative border-l-2 border-navy-900 ml-3 sm:ml-6 space-y-10 pl-6 sm:pl-10">
            {/* Role 1 */}
            <div className="relative">
              <span className="absolute -left-[33px] sm:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-emerald-600 border-4 border-parchment ring-2 ring-navy-900" />
              <div className="ink-border-sm bg-white rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-bold text-navy-900">Senior SEO Specialist</h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                        Current
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-amber-700 mt-0.5">
                      Veridian Cloud Technologies
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <span className="inline-block font-mono text-xs font-semibold text-navy-900 bg-parchment px-3 py-1 rounded-lg border border-slate-200">
                      March 2023 – Present
                    </span>
                    <p className="text-xs text-slate-500 mt-1">
                      Bengaluru, Karnataka (Remote from Mangaluru)
                    </p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700 leading-relaxed list-disc list-inside marker:text-emerald-600">
                  <li>
                    Grew non-branded organic traffic by{" "}
                    <strong className="text-navy-900">145%</strong> (from 110K to 270K monthly
                    sessions) and increased organic demo requests by{" "}
                    <strong className="text-navy-900">82% YoY</strong> across core B2B SaaS product
                    lines targeting US, UK, and APAC markets.
                  </li>
                  <li>
                    Led technical SEO execution for a full domain and CMS migration to{" "}
                    <strong className="text-navy-900">Next.js</strong>, preserving 99% of organic
                    rankings and eliminating 14,000+ legacy redirect chains.
                  </li>
                  <li>
                    Designed and launched a programmatic SEO hub covering{" "}
                    <strong className="text-navy-900">
                      650+ software integration landing pages
                    </strong>
                    , generating <strong className="text-navy-900">₹11.5 Cr ($1.4M)</strong> in
                    attributed organic pipeline within 9 months.
                  </li>
                  <li>
                    Partnered with frontend engineers to improve Core Web Vitals (INP and LCP),
                    raising mobile page pass rates from{" "}
                    <strong className="text-navy-900">38% to 94%</strong> across key commercial
                    templates.
                  </li>
                </ul>
              </div>
            </div>

            {/* Role 2 */}
            <div className="relative">
              <span className="absolute -left-[33px] sm:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-amber-500 border-4 border-parchment ring-2 ring-navy-900" />
              <div className="ink-border-sm bg-white rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-xl font-bold text-navy-900">SEO Strategist</h3>
                    <p className="text-sm font-semibold text-amber-700 mt-0.5">
                      Northstar Commerce Group
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <span className="inline-block font-mono text-xs font-semibold text-navy-900 bg-parchment px-3 py-1 rounded-lg border border-slate-200">
                      June 2020 – February 2023
                    </span>
                    <p className="text-xs text-slate-500 mt-1">Bengaluru, Karnataka</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700 leading-relaxed list-disc list-inside marker:text-amber-600">
                  <li>
                    Managed organic search strategy for a D2C e-commerce catalog of{" "}
                    <strong className="text-navy-900">85,000+ SKUs</strong>, resolving faceted
                    navigation crawl traps and cutting wasted Googlebot crawl volume by{" "}
                    <strong className="text-navy-900">60%</strong>.
                  </li>
                  <li>
                    Built automated{" "}
                    <strong className="text-navy-900">Looker Studio and BigQuery</strong> dashboards
                    blending GSC and GA4 data to track keyword cannibalization, impression share,
                    and revenue per organic landing page.
                  </li>
                  <li>
                    Executed a comprehensive content refresh and pruning initiative across{" "}
                    <strong className="text-navy-900">400+ blog articles</strong>, lifting average
                    keyword positions from <strong className="text-navy-900">14.2 to 6.8</strong>{" "}
                    for high-intent commercial terms.
                  </li>
                  <li>
                    Implemented custom{" "}
                    <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                      Product
                    </code>
                    ,{" "}
                    <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                      FAQPage
                    </code>
                    , and{" "}
                    <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                      Review
                    </code>{" "}
                    JSON-LD schema at scale, increasing organic CTR by{" "}
                    <strong className="text-navy-900">19%</strong> across category pages.
                  </li>
                </ul>
              </div>
            </div>

            {/* Role 3 */}
            <div className="relative">
              <span className="absolute -left-[33px] sm:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-navy-900 border-4 border-parchment ring-2 ring-navy-900" />
              <div className="ink-border-sm bg-white rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-xl font-bold text-navy-900">
                      Digital Marketing &amp; SEO Executive
                    </h3>
                    <p className="text-sm font-semibold text-amber-700 mt-0.5">
                      Coastal Web &amp; Media Solutions
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <span className="inline-block font-mono text-xs font-semibold text-navy-900 bg-parchment px-3 py-1 rounded-lg border border-slate-200">
                      July 2018 – May 2020
                    </span>
                    <p className="text-xs text-slate-500 mt-1">Mangaluru, Karnataka</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700 leading-relaxed list-disc list-inside marker:text-navy-900">
                  <li>
                    Conducted monthly technical crawls using{" "}
                    <strong className="text-navy-900">Screaming Frog</strong> to identify and
                    resolve broken internal links, missing metadata, duplicate title tags, and
                    orphan pages for 15+ regional and national clients.
                  </li>
                  <li>
                    Performed keyword research and competitive gap analyses in{" "}
                    <strong className="text-navy-900">Ahrefs and Semrush</strong> to build quarterly
                    editorial calendars across healthcare, hospitality, and fintech verticals.
                  </li>
                  <li>
                    Coordinated digital PR outreach campaigns and guest placements, securing{" "}
                    <strong className="text-navy-900">95+ editorial backlinks</strong> from DR 60+
                    industry publications.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Core Competencies & Interactive Tech Stack Section */}
        <section id="skills" className="py-14 md:py-20 bg-navy-900 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-amber-400">
                  Capabilities &amp; Tooling
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
                  Core Competencies &amp; Tech Stack
                </h2>
              </div>
              <p className="text-sm text-slate-300 max-w-md">
                Full-stack search engineering combining log-level technical diagnostics, programmatic
                architecture, and SQL/Python data pipelines.
              </p>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {SKILL_TABS.map((tab) => {
                const isActive = activeSkillCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveSkillCategory(tab.key)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-amber-500 text-navy-950"
                        : "bg-navy-800 text-slate-300 hover:text-white border border-slate-700"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Skill Display Card */}
            <div className="bg-navy-800/90 border border-slate-700 rounded-2xl p-6 sm:p-8">
              <div className="max-w-3xl mb-6">
                <h3 className="text-xl font-bold text-white">{currentSkill.title}</h3>
                <p className="text-sm text-slate-300 mt-1">{currentSkill.summary}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {currentSkill.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-2 rounded-xl bg-navy-900 border border-slate-700 text-slate-100 font-mono text-xs sm:text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education & Certifications + Mini SEO Audit Widget */}
        <section id="education" className="py-14 md:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Education & Certifications (Left 6 Cols) */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-amber-600">
                  Credentials
                </span>
                <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight mt-1">
                  Education &amp; Certifications
                </h2>
              </div>

              <div className="space-y-4">
                {/* Degree */}
                <div className="ink-border-sm bg-white rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-md bg-navy-900 text-white font-mono text-[11px] font-semibold">
                        2015 – 2018
                      </span>
                      <h3 className="text-lg font-bold text-navy-900 mt-2">
                        Bachelor of Commerce (B.Com)
                      </h3>
                      <p className="text-sm font-medium text-amber-700">
                        E-Commerce &amp; Digital Marketing
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        St Aloysius College (Autonomous), Mangaluru, Karnataka
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-parchment border border-slate-200 flex items-center justify-center shrink-0 text-navy-900">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Cert 1 */}
                <div className="ink-border-sm bg-white rounded-2xl p-5 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-navy-900">
                      Google Analytics 4 (GA4) Certification
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Google Skillshop • Event Tracking, Attribution &amp; Conversion Modeling
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-mono text-xs font-semibold shrink-0">
                    Verified
                  </span>
                </div>

                {/* Cert 2 */}
                <div className="ink-border-sm bg-white rounded-2xl p-5 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-navy-900">Technical SEO Certification</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Blue Array Academy • Crawl Architecture, Rendering &amp; Log Analysis
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-mono text-xs font-semibold shrink-0">
                    Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Quick SEO Audit & Consultation Card (Right 6 Cols) */}
            <div className="lg:col-span-6">
              <div className="ink-border bg-white rounded-2xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 font-mono text-xs font-semibold">
                    Interactive Tool
                  </span>
                  <span className="text-xs font-mono text-slate-500">Response within 24h</span>
                </div>
                <h3 className="text-2xl font-extrabold text-navy-900">Scope Your Organic Growth</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Enter your domain and select priority areas to generate a tailored SEO audit brief
                  and connect directly with Jimmy.
                </p>

                <form onSubmit={handleInlineAuditSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="inline-domain"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Website Domain
                    </label>
                    <input
                      id="inline-domain"
                      type="text"
                      required
                      value={inlineDomain}
                      onChange={(e) => setInlineDomain(e.target.value)}
                      placeholder="e.g., acmecloud.io"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-navy-900 text-sm font-mono"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                      Select Focus Areas
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {FOCUS_OPTIONS.map((option) => (
                        <label
                          key={option.value}
                          className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:border-navy-900 cursor-pointer text-xs font-medium"
                        >
                          <input
                            type="checkbox"
                            checked={selectedFocus.includes(option.value)}
                            onChange={() => toggleFocusArea(option.value)}
                            className="accent-navy-900 rounded"
                          />
                          <span>{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inline-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Your Work Email
                    </label>
                    <input
                      id="inline-email"
                      type="email"
                      required
                      value={inlineEmail}
                      onChange={(e) => setInlineEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-navy-900 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-navy-900 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Generate Sample Checklist &amp; Request Audit
                  </button>
                </form>

                {/* Dynamic Checklist Preview Output */}
                {auditPreview && (
                  <div className="mt-5 p-4 rounded-xl bg-parchment border border-slate-300 text-xs space-y-2">
                    <div className="flex items-center justify-between font-bold text-navy-900">
                      <span>{auditPreview.header}</span>
                      <span className="text-emerald-700 font-mono">Saved ✓</span>
                    </div>
                    <ul className="space-y-1.5 text-slate-700 list-disc list-inside">
                      {auditPreview.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-navy-950 text-slate-400 py-10 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
              JC
            </div>
            <div>
              <p className="text-sm font-bold text-white">Jimmy Copper</p>
              <p className="text-xs text-slate-400">
                Senior Technical &amp; Growth SEO Specialist • Mangaluru, Karnataka, India
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-mono">
            <button
              type="button"
              onClick={() => copyText("jimmy.copper@email.com", "Email copied!")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              jimmy.copper@email.com
            </button>
            <button
              type="button"
              onClick={() => copyText("+91 98450 71294", "Phone copied!")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              +91 98450 71294
            </button>
            <a
              href="https://linkedin.com/in/jimmycopper"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-400 transition-colors"
            >
              linkedin.com/in/jimmycopper
            </a>
          </div>
        </div>
      </footer>

      <ResumeModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        onDownload={downloadTextResume}
      />

      <AuditModal
        open={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        onSubmitDomain={(domain) => {
          setAuditModalOpen(false);
          showToast(`Consultation request sent for ${domain}!`);
        }}
      />
    </>
  );
}

