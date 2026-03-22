import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Pin, Bell, Newspaper, PartyPopper } from 'lucide-react';

interface NewsItem {
  id: number;
  category: '공지사항' | '보도자료' | '이벤트';
  title: string;
  summary: string;
  content: string;
  date: string;
  pinned?: boolean;
}

const categoryConfig = {
  공지사항: { color: 'text-amber-400 bg-amber-400/10 border-amber-400/20', icon: Bell },
  보도자료: { color: 'text-blue-400 bg-blue-400/10 border-blue-400/20', icon: Newspaper },
  이벤트: { color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20', icon: PartyPopper },
};

const newsData: NewsItem[] = [
  {
    id: 1, category: '공지사항', pinned: true,
    title: '제5회 CANVAS ART展 《공존》 참여 신청 안내',
    summary: '2025년 3월 돈화문 갤러리에서 개최되는 제5회 전시의 참여 신청을 받습니다.',
    content: '제5회 CANVAS ART展 《공존》이 2025년 3월 26일부터 28일까지 서울 종로구 돈화문 갤러리 9층에서 개최됩니다. AI와 인간, 자연과 기술의 공존을 주제로 한 이번 전시에 참여를 원하시는 분은 2월 21일까지 신청해 주세요. 참가비는 200,000원이며, 갤러리 사용료, 액자 제작비, 전시 이벤트 참여가 포함됩니다.',
    date: '2025-01-20',
  },
  {
    id: 2, category: '이벤트',
    title: '미드저니 아트클래스 수강생 모집',
    summary: '2/18-19 양일간 Zoom으로 진행되는 미드저니 아트클래스 수강생을 모집합니다.',
    content: '미드저니를 활용한 AI 아트 제작 기법을 배울 수 있는 아트클래스를 개설합니다. 2월 18일~19일 오후 8시~11시 Zoom 실시간 강의로 진행되며, 참가비는 200,000원(얼리버드 150,000원)입니다. 수강생에게는 전시 참가비 100,000원 할인 혜택이 제공됩니다.',
    date: '2025-01-25',
  },
  {
    id: 3, category: '공지사항',
    title: '아트집 공동출판 참여자 모집',
    summary: '전시 작품을 수록한 아트집 공동출판에 참여하실 작가를 모집합니다.',
    content: '제5회 CANVAS ART展 출품작을 수록한 아트집을 공동출판합니다. 2월 23일~24일 워크숍을 통해 아트집 제작 과정을 함께 진행합니다. 참여비는 150,000원(전시 참가비 별도)이며, 완성된 아트집은 참여 작가 전원에게 배포됩니다.',
    date: '2025-01-28',
  },
  {
    id: 4, category: '이벤트',
    title: '서포터즈 모집 공고',
    summary: '전시 홍보 및 운영을 함께할 서포터즈를 모집합니다.',
    content: '제5회 CANVAS ART展의 성공적인 개최를 위해 서포터즈를 모집합니다. SNS 홍보, 전시장 운영 지원, 관람객 안내 등의 활동을 담당합니다. 홍보 활동 3건 이상 수행 시 전시 참가비 10% 리워드가 제공됩니다.',
    date: '2025-02-01',
  },
  {
    id: 5, category: '공지사항',
    title: '돈화문 갤러리 오시는 길 안내',
    summary: '전시장인 돈화문 갤러리의 위치와 교통편을 안내합니다.',
    content: '돈화문 갤러리는 서울 종로구 돈화문로 71, 9층에 위치하고 있습니다. 지하철 3호선 안국역 또는 1호선 종로3가역에서 도보 10분 거리입니다. 주차장은 건물 지하에 마련되어 있으나, 대중교통 이용을 권장합니다.',
    date: '2025-02-05',
  },
  {
    id: 6, category: '이벤트',
    title: '"공감예술의 날" 프로그램 상세 안내',
    summary: '3/28 메인 이벤트 "공감예술의 날"의 상세 프로그램을 공개합니다.',
    content: '전시 마지막 날인 3월 28일(토) 오후 1시~4시에 "공감예술의 날" 메인 이벤트가 진행됩니다. 작가 토크, 관람객 참여형 AI 아트 체험, 작품 품평회, 네트워킹 시간이 마련됩니다. 이 행사는 전시 관람객 누구나 무료로 참여할 수 있습니다.',
    date: '2025-02-10',
  },
];

function getRelativeDate(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diff === 0) return '오늘';
  if (diff === 1) return '어제';
  if (diff < 7) return `${diff}일 전`;
  if (diff < 30) return `${Math.floor(diff / 7)}주 전`;
  if (diff < 365) return `${Math.floor(diff / 30)}개월 전`;
  return dateStr;
}

export default function NewsPage() {
  const [activeFilter, setActiveFilter] = useState<string>('전체');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filters = ['전체', '공지사항', '보도자료', '이벤트'];
  const pinnedNews = newsData.find((n) => n.pinned);
  const filteredNews = newsData
    .filter((n) => !n.pinned)
    .filter((n) => activeFilter === '전체' || n.category === activeFilter)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <section className="min-h-screen pt-24 pb-20">
      {/* 히어로 */}
      <div className="max-w-4xl mx-auto px-6 mb-12 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">News</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            행사 <span className="gradient-text">소식</span>
          </h1>
          <p className="text-zinc-400">제5회 CANVAS ART展 《공존》 관련 최신 소식을 전합니다</p>
        </motion.div>

        {/* 필터 */}
        <div className="flex justify-center gap-3 mt-8 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm transition-all duration-300 ${
                activeFilter === f
                  ? 'bg-accent text-black font-semibold'
                  : 'bg-white/5 text-zinc-400 border border-white/10 hover:border-accent/30 hover:text-accent'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6">
        {/* 핀 고정 공지 */}
        {pinnedNews && activeFilter === '전체' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 mb-8 border-accent/30 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
            <div className="flex items-center gap-2 mb-3">
              <Pin size={14} className="text-accent" />
              <span className="text-xs text-accent font-semibold">고정 공지</span>
            </div>
            <h3 className="text-white text-xl font-bold mb-2">{pinnedNews.title}</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">{pinnedNews.summary}</p>
            <p className="text-zinc-600 text-xs mt-4">{pinnedNews.date}</p>
          </motion.div>
        )}

        {/* 뉴스 리스트 */}
        <div className="space-y-4">
          {filteredNews.map((news, i) => {
            const config = categoryConfig[news.category];
            const Icon = config.icon;
            const isExpanded = expandedId === news.id;

            return (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : news.id)}
                  className="w-full p-5 flex items-start gap-4 text-left"
                >
                  <div className={`shrink-0 mt-1 p-2 rounded-lg border ${config.color}`}>
                    <Icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${config.color}`}>
                        {news.category}
                      </span>
                      <span className="text-xs text-zinc-600">{getRelativeDate(news.date)}</span>
                    </div>
                    <h3 className="text-white font-semibold mb-1 truncate">{news.title}</h3>
                    <p className="text-zinc-400 text-sm line-clamp-2">{news.summary}</p>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-zinc-500 transition-transform duration-300 mt-1 ${isExpanded ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-0 ml-14">
                        <div className="border-t border-white/5 pt-4">
                          <p className="text-zinc-300 text-sm leading-relaxed">{news.content}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
