import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/90">
      <div className="container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-100">
            ENOCH TECH & TRAINING PVT. LTD.
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Innovative Education • STEM • Robotics • Academic Projects
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <RouterLink to="/" className="hover:text-slate-100">
            Home
          </RouterLink>
          <a href="#services" className="hover:text-slate-100">
            Services
          </a>
          <a href="#projects" className="hover:text-slate-100">
            Projects
          </a>
          <a href="#contact" className="hover:text-slate-100">
            Contact
          </a>
        </div>
        <p className="text-[11px] text-slate-500">
          © {new Date().getFullYear()} ENOCH TECH & TRAINING PVT. LTD. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
