import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Eye, ArrowRight } from 'lucide-react';

interface Exhibition {
  edition: number;
  year: number;
  theme: string;
  themeEn?: string;
  location: string;
  artists: number;
  visitors: number;
  highlight: string;
  current?: boolean;
  poster?: string;
}

const exhibitions: Exhibition[] = [
  { edition: 1, year: 2021, theme: '시작', themeEn: 'Beginning', location: '온라인 전시', artists: 8, visitors: 200, highlight: 'CANVAS ART展의 첫 걸음, AI 아트의 가능성을 탐색한 온라인 전시' },
  { edition: 2, year: 2022, theme: '탐험', themeEn: 'Exploration', location: '서울 갤러리', artists: 15, visitors: 500, highlight: '첫 오프라인 전시, 다양한 AI 도구를 활용한 실험적 작품 전시' },
  { edition: 3, year: 2023, theme: '확장', themeEn: 'Expansion', location: '서울 갤러리', artists: 25, visitors: 1200, highlight: 'AI 아트의 대중화, 관람객 참여형 프로그램 도입' },
  { edition: 4, year: 2024, theme: '연결', themeEn: 'Connection', location: '서울 갤러리', artists: 35, visitors: 2000, highlight: 'AI와 전통 예술의 만남, 아트클래스 & 아트집 출판 프로그램 시작' },
  { edition: 5, year: 2025, theme: '공존', themeEn: 'Coexistence', location: '돈화문 갤러리', artists: 50, visitors: 3000, highlight: 'AI×인간, 자연×기술의 공존을 담은 감성 전시. "공감예술의 날" 메인 이벤트', current: true, poster: '/posters/poster1.png' },
];

function CountUp({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };
        tick();
      }
    }, { threshold: 0.5 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

export default function HistoryPage() {
  const totalArtists = exhibitions.reduce((sum, e) => sum + e.artists, 0);
  const totalVisitors = exhibitions.reduce((sum, e) => sum + e.visitors, 0);

  return (
    <section className="min-h-screen pt-24 pb-20">
      {/* 히어로 */}
      <div className="max-w-4xl mx-auto px-6 mb-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">History</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            CANVAS ART展의 <span className="gradient-text">여정</span>
          </h1>
          <p className="text-zinc-400 text-lg">2021년부터 이어온 AI 아트의 발자취</p>
        </motion.div>

        {/* 통계 카운터 */}
        <div className="grid grid-cols-3 gap-6 mt-14 max-w-2xl mx-auto">
          {[
            { icon: Calendar, label: '전시 횟수', value: exhibitions.length, suffix: '회' },
            { icon: Users, label: '총 참여 작가', value: totalArtists, suffix: '명+' },
            { icon: Eye, label: '총 관람객', value: totalVisitors, suffix: '명+' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <stat.icon size={24} className="text-accent mx-auto mb-3" />
              <p className="text-3xl md:text-4xl font-bold text-white">
                <CountUp target={stat.value} />
                <span className="text-accent text-lg ml-1">{stat.suffix}</span>
              </p>
              <p className="text-zinc-500 text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 세로 타임라인 */}
      <div className="max-w-4xl mx-auto px-6 relative">
        {/* 세로 라인 */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block" />

        {exhibitions.map((exh, i) => {
          const isLeft = i % 2 === 0;
          return (
            <motion.div
              key={exh.edition}
              initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`relative mb-16 md:mb-24 flex flex-col md:flex-row items-center gap-8 ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* 카드 */}
              <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                <div
                  className={`glass-card p-6 md:p-8 inline-block text-left transition-all duration-500 ${
                    exh.current
                      ? 'border-accent/40 shadow-[0_0_30px_rgba(212,165,116,0.1)]'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  {exh.current && (
                    <span className="inline-block text-xs px-3 py-1 rounded-full bg-accent/20 text-accent font-semibold mb-4">
                      현재 진행중
                    </span>
                  )}
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="text-accent text-sm font-mono">#{exh.edition}</span>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
                      {exh.theme}
                      {exh.themeEn && <span className="text-zinc-500 text-base ml-2 font-normal">{exh.themeEn}</span>}
                    </h3>
                  </div>
                  <p className="text-zinc-500 text-sm mb-4">{exh.year} · {exh.location}</p>
                  <p className="text-zinc-300 text-sm leading-relaxed mb-5">{exh.highlight}</p>
                  <div className="flex gap-6 text-sm">
                    <div>
                      <span className="text-zinc-500">작가</span>
                      <span className="text-white font-semibold ml-2">{exh.artists}명</span>
                    </div>
                    <div>
                      <span className="text-zinc-500">관람객</span>
                      <span className="text-white font-semibold ml-2">{exh.visitors.toLocaleString()}명</span>
                    </div>
                  </div>
                  {exh.current && (
                    <a
                      href="https://forms.gle/4t1NoXw5NoBHeD139"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-full bg-accent text-black font-semibold text-sm hover:bg-accent-light transition-all"
                    >
                      참가 신청 <ArrowRight size={14} />
                    </a>
                  )}
                </div>
              </div>

              {/* 중앙 도트 */}
              <div className="hidden md:flex items-center justify-center shrink-0">
                <div className={`w-4 h-4 rounded-full border-2 ${
                  exh.current ? 'border-accent bg-accent/30 animate-pulse-glow' : 'border-white/20 bg-[#0a0a0a]'
                }`} />
              </div>

              {/* 연도 */}
              <div className="flex-1 hidden md:block">
                <p className={`text-5xl font-display font-bold ${exh.current ? 'gradient-text' : 'text-white/10'} ${
                  isLeft ? 'text-left' : 'text-right'
                }`}>
                  {exh.year}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="section-divider" />

      {/* 성장 그래프 (CSS 바 차트) */}
      <div className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="font-display text-2xl font-bold text-white text-center mb-12">
          성장 <span className="gradient-text">그래프</span>
        </h2>

        <div className="space-y-6">
          <p className="text-zinc-500 text-sm mb-6">참여 작가 수</p>
          {exhibitions.map((exh) => (
            <motion.div
              key={exh.edition}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <span className="text-zinc-400 text-sm w-12 shrink-0">{exh.year}</span>
              <div className="flex-1 h-8 bg-white/5 rounded-lg overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(exh.artists / 50) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                  className={`h-full rounded-lg flex items-center justify-end pr-3 ${
                    exh.current
                      ? 'bg-gradient-to-r from-accent/60 to-accent'
                      : 'bg-gradient-to-r from-white/10 to-white/20'
                  }`}
                >
                  <span className="text-xs font-semibold text-white">{exh.artists}명</span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="section-divider" />

      {/* 비전 섹션 */}
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-6">Vision</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
            앞으로의 CANVAS ART展
          </h2>
          <p className="text-zinc-400 leading-relaxed text-lg">
            AI 아트는 단순한 기술이 아닌, 인간 창의성의 새로운 확장입니다.
            CANVAS ART展은 앞으로도 AI와 예술, 기술과 감성이 공존하는
            세계를 탐험하며 더 많은 작가와 관람객을 이어갈 것입니다.
          </p>
          <div className="mt-12 glass-card inline-block px-8 py-4 border-accent/20">
            <p className="text-zinc-500 text-sm">Next Exhibition</p>
            <p className="text-white font-display text-xl font-bold mt-1">제6회 CANVAS ART展</p>
            <p className="text-accent text-sm mt-1">Coming 2026</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
