import React from 'react';
import { motion } from 'framer-motion';
import { companyInfo } from '../../data/siteData';

const CompanyOverview: React.FC = () => {
  return (
    <section id="overview" className="border-t border-slate-800 bg-slate-950 py-16">
      <div className="container grid gap-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">Company Overview</h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            ENOCH TECH & TRAINING PVT. LTD. is a Hyderabad-based academic technology
            partner focused on STEM, Robotics, IoT, AI, and real-time project
            development for schools and colleges.
          </p>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Since 2023, we have been enabling students and educators with
            hands-on learning, project execution, and modern lab ecosystems that
            align with NEP and industry expectations.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-300">
                Establishment
              </p>
              <ul className="mt-2 space-y-1 text-sm text-slate-300">
                {companyInfo.establishedTimeline.map((t) => (
                  <li key={t.year} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span className="font-medium text-slate-100">{t.year}</span>
                    <span className="text-slate-400">– {t.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-300">
                Branches & Operations
              </p>
              <ul className="mt-2 space-y-1 text-sm text-slate-300">
                {companyInfo.branches.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col gap-4"
        >
          <div className="h-36 rounded-2xl bg-gradient-to-tr from-sky-500/30 via-blue-600/30 to-emerald-400/20 p-0.5">
            <div className="flex h-full items-center justify-center rounded-2xl bg-slate-950/80 text-center text-xs text-slate-200 sm:text-sm">
              Placeholder for institutional collaboration image / graphic.
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-300">
              Structured programs
              <span className="block text-[11px] text-slate-400">
                Curriculum-aligned STEM & project modules.
              </span>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-300">
              Outcome-focused
              <span className="block text-[11px] text-slate-400">
                Projects with review, viva, and deployment support.
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CompanyOverview;
