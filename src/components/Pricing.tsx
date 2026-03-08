import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Check, AlertTriangle, ArrowRight, CreditCard } from 'lucide-react';

const includes = [
  '돈화문 갤러리 전시 참여',
  '전문 액자 제작 및 설치',
  '"공감예술의 날" 메인 이벤트 참여',
  '작가해설 및 시상 기회',
];

const procedure = [
  { step: '01', title: '참여신청', desc: '전시회, 후원, 출간, 서포터즈 등', deadline: '2/21(토)' },
  { step: '02', title: '전시작 출품', desc: '미드저니클래스 이후 집중케어로 가능', deadline: '2/28(토)' },
  { step: '03', title: '아트집 출간', desc: '아트집 공동출판 (선택)', deadline: '2/28(토)' },
  { step: '04', title: '전시 참여', desc: '돈화문 갤러리 3일간 전시', deadline: '3/26~28' },
];

export default function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="pricing" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-accent/60 mb-4">How to Join</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            참가 방법 및 <span className="gradient-text">참가비</span>
          </h2>
          <p className="text-zinc-400">간단한 참가 절차로 갤러리 전시에 참여하세요</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full blur-3xl" />
            <div className="relative">
              <h3 className="text-sm tracking-widest uppercase text-accent/60 mb-2">Exhibition Fee</h3>
              <h4 className="text-lg text-zinc-300 font-medium mb-4">전시 참가비</h4>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-bold gradient-text">200,000</span>
                <span className="text-xl text-zinc-400">원</span>
              </div>
              <p className="text-sm text-zinc-500 mb-6">
                작품제작, 홍보 및 안내, 전시장대관, 다과, 초청, 행사준비 포함
              </p>

              <div className="space-y-3 mb-8">
                {includes.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check size={16} className="text-accent flex-shrink-0" />
                    <span className="text-sm text-zinc-300">{item}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                  <span className="text-sm text-accent">+</span>
                  <span className="text-sm text-zinc-400">
                    아트집 공동출판 (전자책+POD): <span className="text-white font-semibold">+150,000원</span>
                  </span>
                </div>
              </div>

              <a
                href="https://forms.gle/4t1NoXw5NoBHeD139"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-accent text-black font-semibold hover:bg-accent-light transition-all duration-300 hover:scale-[1.02]"
              >
                전시 참가 신청하기
                <ArrowRight size={18} />
              </a>
              <p className="text-center text-xs text-zinc-500 mt-3">
                ✨ 돈화문 갤러리에서 여러분의 작품을 선보일 특별한 기회입니다!
              </p>
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <CreditCard size={20} className="text-accent" />
                <h4 className="text-white font-semibold">계좌 이체 정보</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-zinc-500">은행</span>
                  <span className="text-white">카카오뱅크</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-zinc-500">계좌번호</span>
                  <span className="text-white font-mono">3333-26-2555419</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-zinc-500">예금주</span>
                  <span className="text-white">김진수(KAPA)</span>
                </div>
              </div>
              <div className="flex items-start gap-2 mt-4 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10">
                <AlertTriangle size={14} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <span className="text-xs text-amber-300/80">이체시 본인 성함으로 표기해주세요</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="glass-card rounded-2xl p-6"
            >
              <h4 className="text-white font-semibold mb-1">작품 제출 안내</h4>
              <p className="text-xs text-zinc-500 mb-4">2026년 2월 28일 (토) 24:00까지</p>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2"><span className="text-accent/40">&#8226;</span>파일 형식: PNG 최대 해상도</li>
                <li className="flex items-start gap-2"><span className="text-accent/40">&#8226;</span>제출 내용: 작품명, 작품설명, PNG파일</li>
                <li className="flex items-start gap-2"><span className="text-accent/40">&#8226;</span>아트집 공저자: 작가프로필, 사진, 작품(5점) 별도 안내</li>
              </ul>
              <p className="text-xs text-zinc-500 mt-3">
                ⚠️ 캔바에서 포스터 파일로 작업 후 최대해상도 PNG로 업로드
              </p>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <h3 className="text-center text-2xl font-bold text-white mb-10">참가 절차</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {procedure.map((item, i) => (
              <div key={item.step} className="glass-card glass-card-hover rounded-2xl p-6 text-center transition-all duration-500 relative">
                <span className="text-4xl font-bold text-accent/10 absolute top-3 right-4 font-mono">{item.step}</span>
                <div className="relative">
                  <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-zinc-400 mb-3">{item.desc}</p>
                  <span className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent">{item.deadline}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
