import React from 'react';
import { motion } from 'framer-motion';
import { services } from '../../data/siteData';

const Services: React.FC = () => {
  return (
    <section id="services" className="border-t border-slate-800 bg-slate-950 py-16">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-semibold text-slate-50 sm:text-3xl"
        >
          Services Overview
        </motion.h2>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          Interactive programs and solutions for students and institutions.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm shadow-slate-900/60 transition-transform hover:-translate-y-1 hover:border-sky-500/60 hover:shadow-sky-900/50"
            >
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-xs font-semibold text-sky-300">
                {idx + 1}
              </div>
              <h3 className="text-sm font-semibold text-slate-50 sm:text-base">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-xs text-slate-300 sm:text-sm">
                {service.description}
              </p>
              <button className="mt-4 inline-flex items-center text-xs font-semibold text-sky-300 group-hover:text-sky-200">
                {service.cta}
                <span className="ml-1 text-[10px]">→</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
