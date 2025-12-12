import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="border-t border-slate-800 bg-slate-950 py-16">
      <div className="container grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-start">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-semibold text-slate-50 sm:text-3xl"
          >
            Contact Us
          </motion.h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Share your requirements for projects, training, or institutional tie-ups.
          </p>

          <form className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Name
                </label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Phone
                </label>
                <input
                  type="tel"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  placeholder="+91"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Institution / Organization (optional)
                </label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  placeholder="School / College name"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300">
                Message
              </label>
              <textarea
                rows={4}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                placeholder="Share details about your requirement..."
              />
            </div>
            <button
              type="button"
              className="inline-flex items-center rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/40 hover:bg-brand-dark"
            >
              Submit Inquiry
            </button>
          </form>
        </div>

        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-slate-800">
            <iframe
              title="ENOCH TECH & TRAINING Location - Hyderabad"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.492037938256!2d78.474!3d17.385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99f3fce6d6af%3A0x4cf7e7490efa7!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1702200000000!5m2!1sen!2sin"
              width="100%"
              height="260"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-200">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
              ENOCH TECH & TRAINING PVT. LTD.
            </p>
            <p className="mt-2 text-sm text-slate-100">Hyderabad, Telangana</p>
            <p className="mt-1 text-xs text-slate-400">
              Location: Hyderabad, Telangana
            </p>
            <div className="mt-3 space-y-1 text-xs text-slate-300">
              <p>
                <span className="font-semibold text-slate-100">Phone:</span>{' '}
                +91 90147 15645
              </p>
              <p>
                <span className="font-semibold text-slate-100">Email:</span>{' '}
                enochtech001@gmail.com
              </p>
            </div>
            <div className="mt-3 flex gap-3 text-xs">
              <button className="rounded-full bg-slate-800 px-3 py-1.5 text-slate-200">
                FB
              </button>
              <button className="rounded-full bg-slate-800 px-3 py-1.5 text-slate-200">
                IN
              </button>
              <button className="rounded-full bg-slate-800 px-3 py-1.5 text-slate-200">
                IG
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
