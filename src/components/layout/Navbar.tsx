import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'Overview', href: '#overview' },
  { label: 'Journey', href: '#roadmap' },
  { label: 'Mission & Vision', href: '#mission-vision' },
  { label: 'Services', href: '#services' },
  { label: 'Features', href: '#features' },
  { label: 'Projects', href: '#projects' },
  { label: 'Departments', href: '#departments' },
  { label: 'Contact', href: '#contact' },
];

const scrollToId = (id: string) => {
  const el = document.getElementById(id.replace('#', ''));
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  const handleNavClick = (href: string) => {
    scrollToId(href.replace('#', ''));
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur"
   >
      <nav className="container flex items-center justify-between py-4">
        <RouterLink to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand to-accent text-white font-bold">
            E
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-wide text-slate-100">
              ENOCH TECH & TRAINING
            </p>
            <p className="text-[11px] text-slate-400">PVT. LTD.</p>
          </div>
        </RouterLink>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {item.label}
            </button>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand/40 hover:bg-brand-dark transition-colors"
          >
            Contact Us
          </a>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-lg border border-slate-700 p-2 text-slate-200 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          <span className="sr-only">Toggle menu</span>
          <div className="space-y-1">
            <span className="block h-0.5 w-5 bg-slate-200" />
            <span className="block h-0.5 w-4 bg-slate-200" />
          </div>
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-800 bg-slate-950/95 md:hidden">
          <div className="container flex flex-col gap-2 py-3">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="rounded-md px-2 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-800"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('#contact')}
              className="mt-1 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand/40 hover:bg-brand-dark"
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </motion.header>
  );
};

export default Navbar;
