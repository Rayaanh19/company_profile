import React from 'react';
import { motion } from 'framer-motion';
import { videos, VideoItem } from '../../data/siteData';

const Videos: React.FC = () => {
  if (!videos.length) return null;

  return (
    <section
      id="videos"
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
          Videos
        </motion.h2>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          Short clips showcasing STEM, robotics and project work at ENOCH. Your
          final video links can be plugged into this section.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video: VideoItem, idx: number) => (
            <motion.article
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-lg shadow-slate-950/70"
            >
              <div className="relative aspect-video bg-slate-950">
                {/* When you provide final video URLs, update siteData.ts. */}
                <video
                  src={video.src}
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls={false}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-slate-50">
                  {video.title}
                </h3>
                {video.description && (
                  <p className="mt-2 text-xs text-slate-300">
                    {video.description}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Videos;
