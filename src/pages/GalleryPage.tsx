import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import Instructor from '../components/Instructor';
import PosterGallery from '../components/PosterGallery';

interface Artwork {
  id: number;
  title: string;
  artist: string;
  tool: string;
  category: string;
  image: string;
  description: string;
}

const artworks: Artwork[] = [
  { id: 1, title: '공존의 숲', artist: 'Coming Soon', tool: 'Midjourney', category: 'AI 아트', image: '/posters/poster1.png', description: 'AI와 자연이 공존하는 환상적인 숲의 풍경' },
  { id: 2, title: '디지털 하모니', artist: 'Coming Soon', tool: 'DALL-E', category: '디지털 페인팅', image: '/posters/poster2.png', description: '기술과 감성의 조화를 표현한 작품' },
  { id: 3, title: '미래의 초상', artist: 'Coming Soon', tool: 'Stable Diffusion', category: 'AI 아트', image: '/posters/poster3.png', description: 'AI가 상상하는 인간의 미래상' },
  { id: 4, title: '자연의 코드', artist: 'Coming Soon', tool: 'Midjourney', category: '미디어 아트', image: '/posters/poster4.png', description: '자연 속에 숨겨진 디지털 패턴' },
];

const categories = ['전체', 'AI 아트', '미디어 아트', '디지털 페인팅'];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('전체');
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

  const filtered = activeCategory === '전체'
    ? artworks
    : artworks.filter((a) => a.category === activeCategory);

  const navigateArtwork = (direction: number) => {
    if (!selectedArtwork) return;
    const currentIndex = artworks.findIndex((a) => a.id === selectedArtwork.id);
    const nextIndex = (currentIndex + direction + artworks.length) % artworks.length;
    setSelectedArtwork(artworks[nextIndex]);
  };

  return (
    <section className="min-h-screen pt-24 pb-20">
      {/* 히어로 */}
      <div className="max-w-6xl mx-auto px-6 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">Gallery</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            작가와 <span className="gradient-text">작품</span>
          </h1>
          <p className="text-zinc-400 text-lg">AI 아트의 새로운 지평을 열어가는 작가들을 만나보세요</p>
        </motion.div>

        {/* 필터 탭 */}
        <div className="flex justify-center gap-3 mt-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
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

      {/* 강사/디렉터 소개 */}
      <Instructor />
      <div className="section-divider" />

      {/* 작품 갤러리 그리드 */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="font-display text-2xl font-bold text-white mb-10 text-center">출품 작품</h2>
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((artwork) => (
              <motion.div
                key={artwork.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedArtwork(artwork)}
                className="glass-card overflow-hidden cursor-pointer group hover:border-accent/30 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#111]">
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-accent bg-accent/10 px-2 py-0.5 rounded-full">{artwork.category}</span>
                    <span className="text-xs text-zinc-500">{artwork.tool}</span>
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-1">{artwork.title}</h3>
                  <p className="text-zinc-400 text-sm">{artwork.artist}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* 라이트박스 모달 */}
      <AnimatePresence>
        {selectedArtwork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setSelectedArtwork(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full glass-card overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedArtwork(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              >
                <X size={20} />
              </button>
              <button
                onClick={() => navigateArtwork(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() => navigateArtwork(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              >
                <ChevronRight size={24} />
              </button>
              <img
                src={selectedArtwork.image}
                alt={selectedArtwork.title}
                className="w-full aspect-video object-cover"
              />
              <div className="p-6">
                <span className="text-xs text-accent bg-accent/10 px-2 py-0.5 rounded-full">{selectedArtwork.category}</span>
                <h3 className="text-white font-display text-2xl font-bold mt-3 mb-2">{selectedArtwork.title}</h3>
                <p className="text-zinc-400 mb-1">{selectedArtwork.artist} · {selectedArtwork.tool}</p>
                <p className="text-zinc-300 text-sm leading-relaxed mt-4">{selectedArtwork.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="section-divider" />

      {/* 전시 포스터 */}
      <PosterGallery />
    </section>
  );
}
