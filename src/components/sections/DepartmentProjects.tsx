import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { departmentProjects, DepartmentProjectsGroup } from '../../data/siteData';

const DepartmentProjects: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('robotics');
  const activeGroup: DepartmentProjectsGroup | undefined = departmentProjects.find(
    (g) => g.id === activeId
  );

  return (
    <section
      id="departments"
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
          Projects by Department
        </motion.h2>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          Explore representative projects for different domains.
        </p>

        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          {departmentProjects.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setActiveId(dept.id)}
              className={`rounded-full border px-3 py-1.5 transition-colors ${
                activeId === dept.id
                  ? 'border-sky-500 bg-sky-500/10 text-sky-200'
                  : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-sky-500/60'
              }`}
            >
              {dept.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.25 }}
            className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {activeGroup?.items.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm shadow-slate-900/60"
              >
                <h3 className="text-sm font-semibold text-slate-50">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-xs text-slate-300 sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default DepartmentProjects;
