import React from 'react';
import { motion } from 'framer-motion';
import { features } from '../../data/siteData';

const Features: React.FC = () => {
  return (
    <section id="features" className="border-t border-slate-800 bg-slate-950 py-16">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-semibold text-slate-50 sm:text-3xl"
        >
          Key Features
        </motion.h2>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          Why institutions and students choose ENOCH.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.03 }}
              className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4"
            >
              <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15 text-xs text-emerald-300">
                ✓
              </div>
              <p className="text-xs text-slate-200 sm:text-sm">{feature}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
