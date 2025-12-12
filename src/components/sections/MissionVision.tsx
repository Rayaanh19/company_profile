import React from 'react';
import { motion } from 'framer-motion';
import { missionVision } from '../../data/siteData';

const MissionVision: React.FC = () => {
  return (
    <section
      id="mission-vision"
      className="border-t border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-16"
    >
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-semibold text-slate-50 sm:text-3xl"
        >
          Mission & Vision
        </motion.h2>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          What drives ENOCH TECH & TRAINING PVT. LTD.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/5 via-transparent to-emerald-400/10" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
                Mission
              </p>
              <p className="mt-3 text-sm text-slate-200 sm:text-base">
                {missionVision.mission}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 via-transparent to-sky-400/15" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
                Vision
              </p>
              <p className="mt-3 text-sm text-slate-200 sm:text-base">
                {missionVision.vision}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
