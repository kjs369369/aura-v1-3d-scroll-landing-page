import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

export default function VRTour() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-accent/60 mb-4">Virtual Exhibition</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            가상 전시 <span className="gradient-text">VR 투어</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            360도 파노라마로 미리 만나보는 전시 공간을 체험해보세요
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="glass-card p-2 sm:p-3" style={{ borderRadius: '5px' }}>
            <iframe
              src="/vr-tour/goo2sson2.html"
              title="갤러리 VR 투어"
              className="w-full"
              style={{
                height: '500px',
                borderRadius: '5px',
                border: 'none',
              }}
              allow="accelerometer; gyroscope; fullscreen"
              allowFullScreen
            />
          </div>
          <div className="flex items-center justify-center gap-4 mt-4">
            <span className="text-xs text-zinc-500">마우스 드래그로 360도 둘러보기</span>
            <span className="text-zinc-700">|</span>
            <span className="text-xs text-zinc-500">스크롤로 확대/축소</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
