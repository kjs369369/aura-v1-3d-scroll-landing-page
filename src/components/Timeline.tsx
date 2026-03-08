import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { CalendarDays, Image, BookMarked, PartyPopper } from 'lucide-react';

const steps = [
  {
    icon: <CalendarDays size={20} />,
    title: '참여신청 마감',
    date: '2026년 2월 21일 (토)',
    desc: '전시회, 후원, 출간, 서포터즈 등',
    color: 'from-amber-500/20 to-amber-500/5',
  },
  {
    icon: <Image size={20} />,
    title: '작품 제출 마감',
    date: '2026년 2월 28일 (토) 24:00',
    desc: 'PNG 파일 (캔바 포스터 → 최대해상도)',
    color: 'from-orange-500/20 to-orange-500/5',
  },
  {
    icon: <BookMarked size={20} />,
    title: '전시 기간',
    date: '2026년 3월 26일 (목) ~ 28일 (토)',
    desc: '돈화문 갤러리에서 3일간 전시',
    color: 'from-yellow-500/20 to-yellow-500/5',
  },
  {
    icon: <PartyPopper size={20} />,
    title: '"공감예술의 날" 메인 이벤트',
    date: '2026년 3월 28일 (토) 13:00~16:00',
    desc: '작품전시 + 작가해설 + 시상 + Art & Music',
    color: 'from-rose-500/20 to-rose-500/5',
  },
];

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="schedule" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-accent/60 mb-4">Timeline</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
            전시 일정 <span className="gradient-text">안내</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/30 via-accent/10 to-transparent" />

          {steps.map((step, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className={`relative flex items-start gap-6 mb-12 md:mb-16 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="hidden md:block md:w-1/2" />

                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <div className="w-12 h-12 rounded-full bg-[#111] border border-accent/30 flex items-center justify-center text-accent">
                    {step.icon}
                  </div>
                </div>

                <div className={`ml-16 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className={`glass-card rounded-2xl p-6 bg-gradient-to-br ${step.color}`}>
                    <span className="text-xs font-mono text-accent/60">STEP {String(i + 1).padStart(2, '0')}</span>
                    <h3 className="text-lg font-bold text-white mt-1 mb-2">{step.title}</h3>
                    <p className="text-sm font-semibold text-accent mb-1">{step.date}</p>
                    <p className="text-sm text-zinc-400">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-8"
        >
          <p className="text-sm text-zinc-500">
            문의: 김진수 소장 <span className="text-accent/70">010-8921-9536</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
