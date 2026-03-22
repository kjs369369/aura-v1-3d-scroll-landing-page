import React from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, Share2 } from 'lucide-react';

export default function InvitationPage() {
  return (
    <section className="min-h-screen pt-20">
      {/* 초대장 히어로 */}
      <div className="relative flex items-center justify-center min-h-[80vh] px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative text-center max-w-3xl mx-auto"
        >
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-10" />
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-6">Invitation</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-8">
            제5회 CANVAS ART展
            <br />
            <span className="gradient-text">《공존》</span>에
            <br />
            초대합니다
          </h1>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mt-8 mb-10" />
        </motion.div>
      </div>

      {/* 초대 메시지 */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto px-6 py-20 text-center"
      >
        <p className="text-zinc-300 text-lg leading-relaxed mb-8">
          AI와 인간, 자연과 기술이 공존하는 세계를 탐험합니다.
          <br /><br />
          다섯 번째 CANVAS ART展은 '공존(Coexistence)'이라는 주제 아래,
          인공지능이 만들어낸 예술과 인간의 감성이 어우러지는
          특별한 공간을 선사합니다.
          <br /><br />
          여러분의 따뜻한 관심과 함께를 기다립니다.
        </p>
        <div className="mt-12">
          <p className="text-accent font-display text-lg italic">김진수</p>
          <p className="text-zinc-500 text-sm mt-1">AI콘텐츠융합연구소 소장 · 전시 디렉터</p>
        </div>
      </motion.div>

      {/* 전시 핵심 정보 */}
      <div className="max-w-4xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Calendar, label: '일시', value: '2025. 3. 26(목) ~ 28(토)', sub: '3일간' },
            { icon: MapPin, label: '장소', value: '돈화문 갤러리 9층', sub: '서울 종로구 돈화문로 71' },
            { icon: Clock, label: '메인 이벤트', value: '공감예술의 날', sub: '3/28(토) 13:00~16:00' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card p-6 text-center"
            >
              <item.icon size={28} className="text-accent mx-auto mb-4" />
              <p className="text-zinc-500 text-xs tracking-wider uppercase mb-2">{item.label}</p>
              <p className="text-white font-semibold text-lg mb-1">{item.value}</p>
              <p className="text-zinc-400 text-sm">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 참가 신청 CTA */}
      <div className="text-center pb-24 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <a
            href="https://forms.gle/4t1NoXw5NoBHeD139"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 rounded-full bg-accent text-black font-bold text-lg hover:bg-accent-light transition-all duration-300 hover:scale-105"
          >
            함께하기
          </a>
          <p className="text-zinc-500 text-sm mt-4">참가 신청 바로가기</p>
        </motion.div>
      </div>
    </section>
  );
}
