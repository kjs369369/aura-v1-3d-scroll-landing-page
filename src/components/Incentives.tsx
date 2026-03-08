import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Gift, Award, Megaphone, Heart, ShoppingBag } from 'lucide-react';

const rewards = [
  {
    icon: <Award size={20} />,
    title: 'KAEA 협회원',
    subtitle: '임원포함, 연회비 완료',
    highlight: '160,000원',
    desc: '참가비 40,000원 할인',
  },
  {
    icon: <Gift size={20} />,
    title: '아트클래스 수강생',
    subtitle: '유료수강 완료',
    highlight: '100,000원',
    desc: '참가비 100,000원 할인',
  },
  {
    icon: <Heart size={20} />,
    title: '전시 후원가',
    subtitle: '후원금·물품 선택 가능',
    highlight: '2점 출품',
    desc: '추가액자 무료제작 + 굿즈 제공',
  },
  {
    icon: <Megaphone size={20} />,
    title: '행사홍보 3건',
    subtitle: 'SNS·블로그 인증',
    highlight: '10% 리워드',
    desc: '최대 20,000원 캐시백',
  },
  {
    icon: <ShoppingBag size={20} />,
    title: '작품 판매시',
    subtitle: '갤러리 협의',
    highlight: '판매대금 지급',
    desc: '작가에게 판매 수익 전달',
  },
];

export default function Incentives() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0808] to-[#050505]" />
      <div className="max-w-6xl mx-auto relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-accent/60 mb-4">Rewards</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            <span className="gradient-text">인센티브</span> 안내
          </h2>
          <p className="text-zinc-400">다양한 리워드 혜택으로 참가비 부담을 줄여드립니다</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rewards.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl p-6 transition-all duration-500 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm">{item.title}</h4>
                  <p className="text-xs text-zinc-500">{item.subtitle}</p>
                </div>
              </div>
              <div className="text-2xl font-bold gradient-text mb-1">{item.highlight}</div>
              <p className="text-sm text-zinc-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
