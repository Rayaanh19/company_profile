import React from 'react';
import { motion } from 'framer-motion';
import { companyInfo } from '../../data/siteData';

const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-slate-950"
    >
      {/* Background image for tech/education feel */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Students working on technology projects in a lab"
          className="h-full w-full object-cover opacity-30"
        />
        {/* Dark + brand gradient overlay to keep text readable */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-950/85 to-slate-900/90" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(59,130,246,0.24),_transparent_55%)]" />
      </div>
      <div className="container relative flex flex-col items-start gap-10 py-20 md:flex-row md:items-center md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-400">
            Hyderabad • STEM • Projects
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
            {companyInfo.name}
          </h1>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            {companyInfo.tagline}
          </p>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            We partner with schools and colleges to deliver hands-on STEM & Robotics
            training, real-time academic projects, and innovation labs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('services');
                el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/40 hover:bg-brand-dark"
            >
              Explore Services
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('contact');
                el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="text-sm font-semibold text-sky-400 hover:text-sky-300"
            >
              Contact Us
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-xs text-slate-400 sm:text-sm">
            <div className="rounded-full border border-slate-700/70 bg-slate-900/40 px-4 py-2">
              STEM & Robotics Labs
            </div>
            <div className="rounded-full border border-slate-700/70 bg-slate-900/40 px-4 py-2">
              Academic Projects (B.Tech / M.Tech / Diploma)
            </div>
            <div className="rounded-full border border-slate-700/70 bg-slate-900/40 px-4 py-2">
              IoT • AI/ML • Embedded
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          className="mt-4 grid flex-1 gap-4 sm:grid-cols-2 md:mt-0"
        >
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg shadow-slate-900/60">
            <p className="text-xs font-semibold text-sky-300">Since 2023</p>
            <p className="mt-1 text-sm text-slate-300">From pilot batches to a registered Pvt. Ltd. company.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg shadow-slate-900/60">
            <p className="text-xs font-semibold text-sky-300">20+ Tie-ups</p>
            <p className="mt-1 text-sm text-slate-300">Schools and colleges partnered for STEM & projects.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg shadow-slate-900/60">
            <p className="text-xs font-semibold text-sky-300">Multi-domain</p>
            <p className="mt-1 text-sm text-slate-300">Robotics, IoT, AI/ML, Mechanical, Civil, ECE/EEE.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg shadow-slate-900/60">
            <p className="text-xs font-semibold text-sky-300">Hyderabad</p>
            <p className="mt-1 text-sm text-slate-300">Based in Hyderabad, serving institutions across Telangana.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
