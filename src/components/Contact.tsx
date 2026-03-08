import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Phone, FileText, Clock } from 'lucide-react';

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-accent/60 mb-4">Contact</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            문의 및 <span className="gradient-text">연락처</span>
          </h2>
          <p className="text-zinc-400">궁금한 점이 있으시면 언제든 연락해주세요</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-2xl p-8 text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mx-auto mb-4">
              <Phone size={24} />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">전화 문의</h3>
            <a href="tel:010-8921-9536" className="text-2xl font-bold gradient-text hover:opacity-80 transition-opacity">
              010-8921-9536
            </a>
            <p className="text-sm text-zinc-500 mt-2">김진수 소장님께 직접 문의</p>
            <div className="flex items-center justify-center gap-2 mt-3 text-xs text-zinc-600">
              <Clock size={12} />
              평일 오전 9시 ~ 오후 6시
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card rounded-2xl p-8 text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mx-auto mb-4">
              <FileText size={24} />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">온라인 신청</h3>
            <a
              href="https://forms.gle/4t1NoXw5NoBHeD139"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-all duration-300 font-medium"
            >
              신청서 바로가기
            </a>
            <p className="text-sm text-zinc-500 mt-3">간편한 온라인 신청</p>
            <p className="text-xs text-zinc-600">24시간 신청 가능</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
