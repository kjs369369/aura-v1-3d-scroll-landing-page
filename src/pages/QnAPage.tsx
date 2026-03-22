import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown, Phone, FileText, Clock, MessageCircle } from 'lucide-react';

interface FAQItem {
  id: number;
  category: string;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  // 참가 안내
  { id: 1, category: '참가 안내', question: 'AI 아트 초보자도 참여할 수 있나요?', answer: '네, 물론입니다! 사전 프로그램인 미드저니 아트클래스(2/18-19)를 통해 기초부터 배울 수 있습니다. 아트클래스 수강생에게는 전시 참가비 100,000원 할인 혜택도 제공됩니다.' },
  { id: 2, category: '참가 안내', question: '작품 제출 형식과 규격은 어떻게 되나요?', answer: '디지털 이미지 파일(JPG, PNG, TIFF)로 제출하시면 됩니다. 최소 해상도 3000x3000px, 300dpi 이상을 권장합니다. 액자 제작은 참가비에 포함되어 있어 별도 준비가 필요 없습니다.' },
  { id: 3, category: '참가 안내', question: '참가비에 포함된 항목은 무엇인가요?', answer: '참가비 200,000원에는 갤러리 사용료, 액자 제작비, "공감예술의 날" 이벤트 참여가 포함됩니다. 아트집 공동출판은 별도 150,000원입니다.' },
  { id: 4, category: '참가 안내', question: '참가 신청 후 취소/환불이 가능한가요?', answer: '작품 제출 마감일(2/28) 이전까지 전액 환불이 가능합니다. 이후에는 이미 진행된 액자 제작비 등으로 인해 50% 환불됩니다. 취소를 원하시면 010-8921-9536으로 연락 주세요.' },
  // 전시 운영
  { id: 5, category: '전시 운영', question: '전시 관람 시간은 어떻게 되나요?', answer: '전시 기간(3/26~28) 동안 오전 10시부터 오후 6시까지 관람 가능합니다. 마지막 날(3/28)은 "공감예술의 날" 이벤트로 오후 4시까지 운영됩니다. 관람료는 무료입니다.' },
  { id: 6, category: '전시 운영', question: '전시장 위치와 교통편은?', answer: '돈화문 갤러리 9층 (서울 종로구 돈화문로 71). 지하철 3호선 안국역 또는 1호선 종로3가역에서 도보 10분입니다. 건물 지하 주차장이 있으나 대중교통 이용을 권장합니다.' },
  { id: 7, category: '전시 운영', question: '작품 판매는 어떻게 진행되나요?', answer: '전시 기간 중 작품 판매를 원하시는 작가는 판매 희망가를 설정할 수 있습니다. 판매 성사 시 판매대금이 작가에게 직접 지급됩니다. 별도의 수수료는 없습니다.' },
  // 아트클래스
  { id: 8, category: '아트클래스', question: '미드저니 아트클래스 수강에 필요한 준비물은?', answer: 'Zoom 접속이 가능한 PC/노트북과 인터넷 환경이 필요합니다. 미드저니 구독(Basic Plan 이상)을 미리 준비해 주시면 실습에 참여할 수 있습니다. 구독 방법은 수강 전 안내드립니다.' },
  { id: 9, category: '아트클래스', question: '아트클래스만 별도로 참여할 수 있나요?', answer: '네, 아트클래스만 별도 수강이 가능합니다. 수강료는 200,000원(얼리버드 150,000원)이며, 수강 후 전시 참여를 결정하셔도 됩니다. 수강생에게는 전시 참가비 100,000원 할인 혜택이 있습니다.' },
  // 기타
  { id: 10, category: '기타', question: '서포터즈 활동 내용은 무엇인가요?', answer: 'SNS 홍보 콘텐츠 제작 및 게시, 전시장 운영 지원, 관람객 안내 등의 활동을 합니다. 홍보 활동 3건 이상 수행 시 전시 참가비 10% 리워드가 제공됩니다.' },
  { id: 11, category: '기타', question: '아트집 출판은 어떻게 참여하나요?', answer: '전시 참가 신청 시 아트집 공동출판 옵션(+150,000원)을 선택하시면 됩니다. 2/23-24 워크숍을 통해 제작 과정을 함께 진행하며, 완성된 아트집은 참여 작가 전원에게 배포됩니다.' },
];

const faqCategories = ['전체', '참가 안내', '전시 운영', '아트클래스', '기타'];

export default function QnAPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('전체');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredFAQ = useMemo(() => {
    return faqData
      .filter((item) => activeCategory === '전체' || item.category === activeCategory)
      .filter((item) =>
        searchQuery === '' ||
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase())
      );
  }, [activeCategory, searchQuery]);

  return (
    <section className="min-h-screen pt-24 pb-20">
      {/* 히어로 */}
      <div className="max-w-4xl mx-auto px-6 mb-12 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">Q&A</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            자주 묻는 <span className="gradient-text">질문</span>
          </h1>
          <p className="text-zinc-400 mb-8">궁금한 점을 검색하거나, 카테고리별로 찾아보세요</p>

          {/* 검색바 */}
          <div className="relative max-w-lg mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="질문 검색..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-accent/50 text-sm"
            />
          </div>
        </motion.div>

        {/* 카테고리 탭 */}
        <div className="flex justify-center gap-3 mt-8 flex-wrap">
          {faqCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setExpandedId(null); }}
              className={`px-5 py-2 rounded-full text-sm transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-accent text-black font-semibold'
                  : 'bg-white/5 text-zinc-400 border border-white/10 hover:border-accent/30 hover:text-accent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ 리스트 */}
      <div className="max-w-3xl mx-auto px-6 mb-20">
        {filteredFAQ.length === 0 ? (
          <div className="text-center py-16 text-zinc-500">
            <Search size={40} className="mx-auto mb-4 opacity-30" />
            <p>검색 결과가 없습니다</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFAQ.map((item, i) => {
              const isExpanded = expandedId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="w-full p-5 flex items-center gap-4 text-left"
                  >
                    <span className="text-xs text-accent bg-accent/10 px-2 py-0.5 rounded-full shrink-0">
                      {item.category}
                    </span>
                    <span className="flex-1 text-white font-medium text-[15px]">{item.question}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-zinc-500 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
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
                        <div className="px-5 pb-5">
                          <div className="border-t border-white/5 pt-4 ml-[calc(2rem+2.5rem)]">
                            <p className="text-zinc-300 text-sm leading-relaxed">{item.answer}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      <div className="section-divider" />

      {/* 문의하기 */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="font-display text-2xl font-bold text-white text-center mb-10">
          직접 <span className="gradient-text">문의하기</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a href="tel:010-8921-9536" className="glass-card p-6 flex items-center gap-5 hover:border-accent/30 transition-all group">
            <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent/20 transition-colors">
              <Phone size={24} />
            </div>
            <div>
              <p className="text-white font-semibold text-lg">전화 문의</p>
              <p className="text-accent text-sm mt-1">010-8921-9536</p>
              <div className="flex items-center gap-1 text-zinc-500 text-xs mt-2">
                <Clock size={12} />
                <span>평일 10:00 ~ 18:00</span>
              </div>
            </div>
          </a>

          <a
            href="https://forms.gle/4t1NoXw5NoBHeD139"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-6 flex items-center gap-5 hover:border-accent/30 transition-all group"
          >
            <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent/20 transition-colors">
              <FileText size={24} />
            </div>
            <div>
              <p className="text-white font-semibold text-lg">온라인 문의</p>
              <p className="text-zinc-400 text-sm mt-1">Google Form으로 문의하기</p>
              <p className="text-zinc-500 text-xs mt-2">24시간 접수 가능</p>
            </div>
          </a>
        </div>

        <div className="text-center mt-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-sm">
            <MessageCircle size={14} className="text-accent" />
            <span>우측 하단 AI 챗봇으로 즉시 답변받기</span>
          </div>
        </div>
      </div>
    </section>
  );
}
