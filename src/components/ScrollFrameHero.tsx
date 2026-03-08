import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const TOTAL_FRAMES = 50;

function useTypingEffect(text: string, speed = 80, delay = 0, enabled = true) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setDisplayed('');
      setDone(false);
      return;
    }
    setDisplayed('');
    setDone(false);

    const delayTimer = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1));
          i++;
        } else {
          setDone(true);
          clearInterval(interval);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(delayTimer);
  }, [text, speed, delay, enabled]);

  return { displayed, done };
}

export default function ScrollFrameHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const currentFrame = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const img = imagesRef.current[index];
    if (!canvas || !ctx || !img || !img.complete) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = rect.width / rect.height;
    let drawW: number, drawH: number, drawX: number, drawY: number;

    if (imgRatio > canvasRatio) {
      drawH = rect.height;
      drawW = drawH * imgRatio;
      drawX = (rect.width - drawW) / 2;
      drawY = 0;
    } else {
      drawW = rect.width;
      drawH = drawW / imgRatio;
      drawX = 0;
      drawY = (rect.height - drawH) / 2;
    }

    ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frames/frame_${String(i).padStart(3, '0')}.png`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) {
          setLoaded(true);
          drawFrame(0);
        }
      };
      images.push(img);
    }
    imagesRef.current = images;
  }, [drawFrame]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      const frameIndex = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(v * TOTAL_FRAMES)));
      if (frameIndex !== currentFrame.current) {
        currentFrame.current = frameIndex;
        requestAnimationFrame(() => drawFrame(frameIndex));
      }
    });
    return unsubscribe;
  }, [scrollYProgress, drawFrame]);

  useEffect(() => {
    const handleResize = () => drawFrame(currentFrame.current);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrame]);

  const titleOpacity = useTransform(scrollYProgress, [0, 0.08, 0.25], [1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.25], [0, -60]);
  const midOpacity = useTransform(scrollYProgress, [0.25, 0.4, 0.65], [0, 1, 0]);
  const ctaOpacity = useTransform(scrollYProgress, [0.65, 0.8, 1], [0, 1, 1]);

  const { displayed: subtitle, done: subtitleDone } = useTypingEffect(
    '5th CANVAS ART Exhibition',
    60,
    500,
    loaded
  );

  const { displayed: desc } = useTypingEffect(
    'AI × 인간, 자연 × 기술의 공존을 담은 감성 전시',
    40,
    2500,
    loaded && subtitleDone
  );

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-black">
      {!loaded && (
        <div className="fixed inset-0 z-50 bg-[#050505] flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-2 border-accent/30 border-t-accent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm text-zinc-500 tracking-widest uppercase">Loading Exhibition</p>
          </div>
        </div>
      )}

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ imageRendering: 'auto' }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4">
          <motion.div style={{ opacity: titleOpacity, y: titleY }} className="text-center">
            <p className="text-base md:text-xl tracking-[0.3em] uppercase text-accent/80 mb-6 font-light min-h-[2em]">
              {subtitle}
              {!subtitleDone && loaded && <span className="typing-cursor" />}
            </p>
            <h1 className="font-display text-7xl sm:text-9xl md:text-[10rem] lg:text-[12rem] font-bold text-white leading-none">
              <span className="block gradient-text">공존</span>
            </h1>
            <p className="font-display text-3xl sm:text-4xl md:text-5xl italic text-white/60 mt-4">
              Coexistence
            </p>
            <p className="mt-8 text-base md:text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed min-h-[1.5em]">
              {desc}
            </p>
            <div className="mt-12 flex items-center justify-center gap-2 text-zinc-500">
              <div className="w-5 h-8 border border-zinc-600 rounded-full flex items-start justify-center p-1.5">
                <motion.div
                  className="w-1.5 h-2 bg-zinc-400 rounded-full"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
              <span className="text-xs tracking-widest uppercase">Scroll</span>
            </div>
          </motion.div>

          <motion.div style={{ opacity: midOpacity }} className="absolute text-center max-w-3xl px-4">
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold text-white leading-tight">
              예술과 기술이<br />
              <span className="gradient-text">만나는 순간</span>
            </h2>
            <p className="mt-8 text-lg md:text-xl text-zinc-400 leading-relaxed">
              한국AI전문가교육협회(KAEA)와 AI콘텐츠융합연구소(AICLab)가<br className="hidden sm:block" />
              함께하는 제5회 CANVAS ART展
            </p>
          </motion.div>

          <motion.div style={{ opacity: ctaOpacity }} className="absolute text-center">
            <p className="text-base tracking-[0.2em] uppercase text-accent/60 mb-4">
              2026. 3. 26 &mdash; 28
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold text-white mb-3">
              돈화문 갤러리
            </h2>
            <p className="text-lg text-zinc-400 mb-10">서울 종로구 돈화문로 71, 9층</p>
            <a
              href="https://forms.gle/4t1NoXw5NoBHeD139"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex items-center gap-2 px-10 py-5 rounded-full bg-accent text-black font-semibold text-lg hover:bg-accent-light transition-all duration-300 hover:scale-105 animate-pulse-glow"
            >
              전시 참가 신청하기
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
