"use client";

import type { FormEvent } from "react";
import { useState } from "react";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export function ResumeModal({ open, onClose, onDownload }: ResumeModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col border-2 border-navy-900 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-parchment border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-navy-900">Jimmy Copper — Executive Resume</h3>
            <p className="text-xs text-slate-500 font-mono">
              Senior Technical &amp; Growth SEO Specialist • Mangaluru, India
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-200 text-slate-600 cursor-pointer"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-sm text-slate-700 leading-relaxed">
          <div className="border-b border-slate-200 pb-4">
            <h4 className="text-xl font-extrabold text-navy-900">JIMMY COPPER</h4>
            <p className="text-amber-700 font-semibold">Senior Technical &amp; Growth SEO Specialist</p>
            <p className="text-xs font-mono text-slate-600 mt-1">
              Mangaluru, Karnataka • +91 98450 71294 • jimmy.copper@email.com • jimmycopperseo.in
            </p>
          </div>

          <div>
            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-navy-900 mb-1">
              Summary
            </h5>
            <p>
              Data-driven SEO Specialist with 6+ years of experience scaling organic search traffic,
              qualified leads, and domain authority for B2B SaaS and high-volume e-commerce brands
              across Indian and global markets.
            </p>
          </div>

          <div>
            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-navy-900 mb-1.5">
              Key Highlights
            </h5>
            <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm">
              <li>
                <strong>Veridian Cloud Technologies (2023–Present):</strong> +145% non-branded organic
                growth (110K → 270K/mo), ₹11.5 Cr ($1.4M) pipeline from 650+ programmatic pages, 99%
                ranking retention during Next.js migration, 94% mobile CWV pass rate.
              </li>
              <li>
                <strong>Northstar Commerce Group (2020–2023):</strong> Managed 85,000+ SKU D2C catalog,
                reduced wasted crawl volume by 60%, lifted 400+ refreshed articles from pos 14.2 to
                6.8, +19% CTR via JSON-LD schema.
              </li>
              <li>
                <strong>Coastal Web &amp; Media Solutions (2018–2020):</strong> Technical crawls for 15+
                clients, 95+ DR 60+ editorial backlinks.
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-navy-900 mb-1">
              Education
            </h5>
            <p className="text-xs sm:text-sm">
              B.Com in E-Commerce &amp; Digital Marketing — St Aloysius College (Autonomous), Mangaluru
              (2015–2018)
            </p>
          </div>
        </div>

        <div className="px-6 py-3.5 bg-parchment border-t border-slate-200 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onDownload}
            className="px-4 py-2 rounded-xl bg-navy-900 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Download Resume (.txt)
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-navy-900 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

interface AuditModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitDomain: (domain: string) => void;
}

export function AuditModal({ open, onClose, onSubmitDomain }: AuditModalProps) {
  const [domain, setDomain] = useState("");
  const [goal, setGoal] = useState("Full Technical SEO & Crawl Budget Audit");
  const [email, setEmail] = useState("");

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = domain.trim();
    if (!trimmed) return;
    onSubmitDomain(trimmed);
    setDomain("");
    setEmail("");
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-md w-full border-2 border-navy-900 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-parchment border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-navy-900">Book an SEO Consultation</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-600 cursor-pointer"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
              Target Website URL
            </label>
            <input
              type="text"
              required
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="https://yourcompany.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-navy-900 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
              Primary Objective
            </label>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-navy-900 text-sm bg-white"
            >
              <option>Full Technical SEO &amp; Crawl Budget Audit</option>
              <option>Programmatic SEO Architecture &amp; Scaling</option>
              <option>Next.js / Framework Migration Protection</option>
              <option>Core Web Vitals (INP/LCP) Optimization</option>
              <option>International Hreflang &amp; Multi-Region Rollout</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
              Your Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-navy-900 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-navy-900 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Send Audit Request to Jimmy
          </button>
        </form>
      </div>
    </div>
  );
}

