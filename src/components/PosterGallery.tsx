import React, { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

const posters = [
  { src: '/posters/poster1.png', alt: '공존 포스터 - 자연' },
  { src: '/posters/poster2.png', alt: '공존 포스터 - 빛' },
  { src: '/posters/poster3.png', alt: '공존 포스터 - 시간' },
  { src: '/posters/poster4.png', alt: '공존 포스터 - 소리' },
];

export default function PosterGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0808] to-[#050505]" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-accent/60 mb-4">Exhibition Posters</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
            전시 포스터 <span className="gradient-text">4 Versions</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {posters.map((poster, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="relative group"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className={`relative rounded-2xl overflow-hidden transition-all duration-700 ${
                  hoveredIndex !== null && hoveredIndex !== i ? 'opacity-40 scale-95' : 'opacity-100 scale-100'
                } ${hoveredIndex === i ? 'scale-105 z-10' : ''}`}
              >
                <div className="gradient-border rounded-2xl">
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    className="w-full aspect-[3/4] object-cover rounded-2xl"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <span className="text-xs px-3 py-1 rounded-full bg-accent/20 text-accent backdrop-blur-sm">
                    Ver. {i + 1}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
