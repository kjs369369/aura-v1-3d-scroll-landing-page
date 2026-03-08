import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Ticket, Shield, BookOpen, FileText, Brush, Frame, BadgeCheck, ArrowRight } from 'lucide-react';

const benefits = [
  { icon: <Ticket size={22} />, title: '전시회 참여 할인', desc: '회원 혜택으로 전시 참가비 할인 제공' },
  { icon: <Shield size={22} />, title: '전시 서포터즈 자격', desc: '전시회 서포터즈로 활동할 수 있는 기회' },
  { icon: <BookOpen size={22} />, title: '클래스 할인 혜택', desc: '향후 김진수소장 클래스 할인 혜택' },
  { icon: <FileText size={22} />, title: '특별 자료 증정', desc: '미드저니 고급 활용법 자료 다수 증정' },
];

const debutSteps = [
  { icon: <Brush size={20} />, title: '작품 완성', desc: '클래스에서 전시급 작품 완성' },
  { icon: <Frame size={20} />, title: '전시 참여', desc: '갤러리에서 작품 전시' },
  { icon: <BadgeCheck size={20} />, title: '작가 인증', desc: '공식 아트 작가로 인정' },
];

export default function Benefits() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="benefits" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080808] to-[#050505]" />
      <div className="max-w-6xl mx-auto relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-accent/60 mb-4">Benefits</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            클래스 참여 <span className="gradient-text">혜택</span>
          </h2>
          <p className="text-zinc-400">단순한 수업을 넘어 특별한 기회를 제공합니다</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {benefits.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl p-6 text-center transition-all duration-500 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                {item.icon}
              </div>
              <h4 className="text-white font-semibold mb-2">{item.title}</h4>
              <p className="text-sm text-zinc-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="glass-card rounded-3xl p-8 md:p-12"
        >
          <h3 className="text-center text-2xl sm:text-3xl font-bold text-white mb-3">
            갤러리 전시 작가 <span className="gradient-text">데뷔 기회</span>
          </h3>
          <p className="text-center text-zinc-500 mb-12 text-sm">전시 작가로 첫발을 내딛는 여정</p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            {debutSteps.map((step, i) => (
              <React.Fragment key={step.title}>
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-3">
                    {step.icon}
                  </div>
                  <span className="text-xs font-mono text-accent/50 mb-1">STEP {i + 1}</span>
                  <h4 className="text-white font-semibold mb-1">{step.title}</h4>
                  <p className="text-xs text-zinc-500">{step.desc}</p>
                </div>
                {i < debutSteps.length - 1 && (
                  <ArrowRight size={20} className="text-accent/30 hidden md:block flex-shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-base text-zinc-300 italic mb-2">
              "갤러리 전시작가로 첫발을 내딛는 기회, 놓치지 마세요!"
            </p>
            <p className="text-sm text-zinc-500">
              아트클래스 수강하지 않고 전시회 참여만 하셔도 됩니다. 🎁
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
