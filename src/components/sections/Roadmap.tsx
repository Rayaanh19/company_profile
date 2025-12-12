import React from 'react';
import { motion } from 'framer-motion';
import { roadmap } from '../../data/siteData';

const Roadmap: React.FC = () => {
  return (
    <section id="roadmap" className="border-t border-slate-800 bg-slate-950 py-16">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-semibold text-slate-50 sm:text-3xl"
        >
          Roadmap & Journey
        </motion.h2>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          A quick view of how ENOCH TECH & TRAINING PVT. LTD. has evolved.
        </p>

        <div className="mt-10 overflow-x-auto pb-4">
          <div className="flex min-w-full gap-6 md:gap-10">
            {roadmap.map((step, idx) => (
              <motion.div
                key={step.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="relative flex min-w-[220px] flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-4"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/20 text-xs font-semibold text-sky-300">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-sky-300">
                      {step.year}
                    </p>
                    <p className="text-sm font-medium text-slate-100">{step.title}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-300 sm:text-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
