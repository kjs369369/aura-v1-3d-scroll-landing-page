import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: '초보자도 참여 가능한가요?', a: '네, 기초부터 차근차근 알려드립니다.' },
  { q: '필요한 준비물이 있나요?', a: '컴퓨터와 인터넷만 있으면 됩니다.' },
  { q: '수업은 녹화되나요?', a: '네, 복습할 수 있도록 제공됩니다.' },
  { q: '전시 참여는 필수인가요?', a: '아니요, 선택사항입니다. 아트클래스만 수강하셔도 됩니다.' },
];

function FAQItem({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-white/5">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className={`text-base font-medium transition-colors ${isOpen ? 'text-accent' : 'text-zinc-200 group-hover:text-white'}`}>
          {q}
        </span>
        <ChevronDown
          size={18}
          className={`text-zinc-500 transition-transform duration-300 flex-shrink-0 ml-4 ${isOpen ? 'rotate-180 text-accent' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-sm text-zinc-400 pb-5 pl-0">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080808] to-[#050505]" />
      <div className="max-w-2xl mx-auto relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-accent/60 mb-4">FAQ</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            자주 묻는 <span className="gradient-text">질문</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-2xl px-6 md:px-8"
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
