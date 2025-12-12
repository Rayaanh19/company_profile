import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioItems, PortfolioCategory } from '../../data/siteData';

const categories: PortfolioCategory[] = [
  'Robotics Projects',
  'IoT Projects',
  'AI/ML Projects',
  'Mechanical Design Projects',
  'Civil Engineering Projects',
  'ECE/EEE Projects',
];

const Portfolio: React.FC = () => {
  const [active, setActive] = useState<PortfolioCategory>('Robotics Projects');
  const filtered = portfolioItems.filter((item) => item.category === active);

  return (
    <section id="projects" className="border-t border-slate-800 bg-slate-950 py-16">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-semibold text-slate-50 sm:text-3xl"
        >
          Project Portfolio
        </motion.h2>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          A snapshot of academic and innovation projects across domains.
        </p>

        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full border px-3 py-1.5 transition-colors ${
                active === cat
                  ? 'border-sky-500 bg-sky-500/10 text-sky-200'
                  : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-sky-500/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.25 }}
            className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 shadow-lg shadow-slate-950/70"
              >
                <div className="relative h-40 overflow-hidden">
                  <motion.img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 text-[11px] text-slate-200">
                    <span className="inline-flex rounded-full bg-slate-900/80 px-2 py-0.5 font-medium text-sky-300">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-sm font-semibold text-slate-50">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs text-slate-300">
                    {project.description}
                  </p>
                  <button className="mt-3 inline-flex items-center text-xs font-semibold text-sky-300 group-hover:text-sky-200">
                    View More
                    <span className="ml-1 text-[10px]">→</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;
