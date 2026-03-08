import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ExternalLink, CheckCircle2 } from 'lucide-react';

const credentials = [
  'AI 아트 전문가로 다수의 전시회 기획 및 참여',
  '미드저니 마스터 클래스 전문 강사',
  '수많은 아티스트들의 갤러리 데뷔를 도움',
  'CANVAS ART전 기획자 및 큐레이터',
];

export default function Instructor() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="instructor" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-accent/60 mb-4">Instructor</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
            강사 <span className="gradient-text">소개</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card rounded-3xl p-8 md:p-12"
        >
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="relative flex-shrink-0">
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden gradient-border">
                <img
                  src="/instructor.png"
                  alt="김진수 소장"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-14 h-14 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-2xl backdrop-blur-sm">
                🎨
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl font-bold text-white mb-1">김진수 소장</h3>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-4">
                <a
                  href="https://aiclab-homepage.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent-light transition-colors"
                >
                  [AICLab] AI콘텐츠융합연구소장
                  <ExternalLink size={12} />
                </a>
              </div>
              <p className="text-sm text-zinc-500 mb-6">GEO마케팅연구원 부원장</p>

              <div className="space-y-3 mb-8">
                {credentials.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-zinc-300">{item}</span>
                  </div>
                ))}
              </div>

              <blockquote className="relative pl-4 border-l-2 border-accent/30">
                <p className="text-base text-zinc-300 italic leading-relaxed">
                  "AI 아트는 단순한 기술이 아닙니다. 여러분의 감성과 창의성을 표현하는 새로운 언어입니다.
                  함께 새로운 창작의 세계를 만나보세요!"
                </p>
              </blockquote>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
