import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Palette, BookOpen, Users, Music } from 'lucide-react';

const preEvents = [
  {
    icon: <Palette size={20} />,
    title: '미드저니 아트클래스',
    tag: '선택',
    details: ['2/18(수), 19(목) Zoom 라이브 / 오후 8시~11시', '참가비 20만원 (얼리버드 15만원)', 'KAPA협회원 50% 할인 / AI캔버스 무료'],
  },
  {
    icon: <BookOpen size={20} />,
    title: '아트집 공동출판',
    tag: '전자책+POD',
    details: ['15만원 / 행사당일 종이책 2권 증정', '2/23(월), 24(화) 자율참가로 출간 마스터', '※ 아트집 출간은 전시회 참여가 기본'],
  },
  {
    icon: <Users size={20} />,
    title: '서포터즈 운영',
    tag: '자원봉사',
    details: ['작품설치, 도슨트, 홍보물 제작', '굿즈PM, 행사준비 및 운영', '2점 출품 + 추가액자 무료제작'],
  },
  {
    icon: <Music size={20} />,
    title: '"공감예술의 날" 메인 이벤트',
    tag: '3/28(토)',
    details: ['13:00~16:00 돈화문 갤러리', '작품전시 + 작가해설 + 시상', 'Art & Music 퍼포먼스'],
  },
];

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function ExhibitionInfo() {
  return (
    <section id="exhibition" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-20">
            <p className="text-sm tracking-[0.3em] uppercase text-accent/60 mb-4">About the Exhibition</p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              《공존》 <span className="gradient-text">전시 안내</span>
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              AI&times;인간, 자연&times;기술의 공존을 감성 중심으로 시각화한 그룹전입니다.
              <br />
              작품전시 + 작가해설 + 시상 + Art &amp; Music으로 진행됩니다.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {[
            { label: '전시 기간', value: '2026.3.26(목)~28(토)', sub: '3일간 갤러리 전시', icon: '📅' },
            { label: '전시 장소', value: '돈화문 갤러리', sub: '서울 종로구 돈화문로 71, 9층', icon: '📍' },
            { label: '메인 이벤트', value: '3/28(토) 13:00~16:00', sub: '"공감예술의 날" Art & Music', icon: '🎵' },
          ].map((card, i) => (
            <FadeIn key={card.label} delay={i * 0.15}>
              <div className="glass-card glass-card-hover rounded-2xl p-8 text-center transition-all duration-500">
                <span className="text-3xl mb-4 block">{card.icon}</span>
                <h3 className="text-sm tracking-widest uppercase text-accent/70 mb-3">{card.label}</h3>
                <p className="text-xl font-semibold text-white mb-1">{card.value}</p>
                <p className="text-sm text-zinc-500">{card.sub}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">사전 진행 안내</h3>
            <p className="text-zinc-500">전시 전 다양한 프로그램에 참여하세요</p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {preEvents.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1}>
              <div className="glass-card glass-card-hover rounded-2xl p-6 transition-all duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{item.title}</h4>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent/80">{item.tag}</span>
                  </div>
                </div>
                <ul className="space-y-2">
                  {item.details.map((d, j) => (
                    <li key={j} className="text-sm text-zinc-400 flex items-start gap-2">
                      <span className="text-accent/40 mt-1">&#8226;</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
