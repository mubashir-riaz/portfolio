import React from 'react';
import { Mail, ArrowUpRight } from 'lucide-react';

export default function Work() {
  return (
    <div className="min-h-screen bg-[#202838] bg-architect-grid-dark text-slate-100 font-sans flex flex-col justify-between selection:bg-sky-400/25 selection:text-white">
      {/* Standalone Header */}
      <header className="w-full border-b border-white/[0.09] bg-[#202838]/85 backdrop-blur-md">
        <div className="max-w-[760px] w-full mx-auto px-5 sm:px-8 h-[64px] flex items-center justify-between gap-4">
          <span className="font-heading text-[15px] sm:text-[16.5px] font-bold text-slate-50 tracking-[-0.02em]">
            Freelance Work & Services
          </span>
          <span className="inline-flex items-center gap-2 text-[11.5px] font-mono text-sky-300 bg-sky-400/10 border border-sky-400/25 px-3 py-1 rounded-full shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            <span>In Progress</span>
          </span>
        </div>
      </header>

      {/* Main Freelance Standalone Content */}
      <main className="max-w-[760px] w-full mx-auto px-5 sm:px-8 py-16 sm:py-24 text-left animate-fade-up">
        <div className="rounded-2xl border border-white/[0.09] bg-[#252f42]/90 p-7 sm:p-10 space-y-6">
          <div className="inline-block text-[11.5px] sm:text-[12px] font-mono text-sky-400 uppercase tracking-[0.12em] font-semibold">
            // Freelance Portfolio
          </div>

          <h1 className="font-heading text-[30px] sm:text-[40px] font-extrabold tracking-[-0.03em] text-slate-50 leading-[1.15]">
            Under Construction
          </h1>

          <div className="text-[15px] sm:text-[16px] leading-[1.75] text-slate-300 space-y-3 max-w-[58ch]">
            <p>
              This space is reserved for freelance projects, client case studies, and engineering consulting services.
            </p>
            <p className="text-[13.5px] sm:text-[14.5px] font-mono text-slate-400">
              Work is currently in pending and will be launched soon.
            </p>
          </div>

          <div className="pt-2">
            <a
              href="mailto:mubashiriaz10@gmail.com?subject=Freelance%20Inquiry"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#0f172a] font-semibold text-[13.5px] sm:text-[14px] transition-colors cursor-pointer"
            >
              <Mail size={15} />
              <span>Inquire for freelance work</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </main>

      {/* Standalone Footer */}
      <footer className="max-w-[760px] w-full mx-auto px-5 sm:px-8 py-7 border-t border-white/[0.08] text-[12.5px] font-mono text-slate-500 text-center">
        <p>&copy; {new Date().getFullYear()} Freelance Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}
