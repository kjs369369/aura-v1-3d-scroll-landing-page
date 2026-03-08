import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ScrollVideoProps {
  videoSrc: string;
}

export default function ScrollVideo({ videoSrc }: ScrollVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [duration, setDuration] = useState(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    if (videoRef.current) {
      const handleLoadedMetadata = () => {
        setDuration(videoRef.current?.duration || 0);
      };
      videoRef.current.addEventListener('loadedmetadata', handleLoadedMetadata);
      return () => {
        videoRef.current?.removeEventListener('loadedmetadata', handleLoadedMetadata);
      };
    }
  }, [videoSrc]);

  const currentTime = useTransform(scrollYProgress, [0, 1], [0, duration]);

  useEffect(() => {
    return currentTime.onChange((latest) => {
      if (videoRef.current && !isNaN(latest)) {
        requestAnimationFrame(() => {
          if (videoRef.current) {
            videoRef.current.currentTime = latest;
          }
        });
      }
    });
  }, [currentTime]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-black">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        <video
          ref={videoRef}
          src={videoSrc}
          className="h-full w-full object-cover"
          muted
          playsInline
          preload="auto"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <motion.div
            style={{ opacity: useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 1, 0]) }}
            className="text-center"
          >
            <h1 className="font-sans text-6xl font-bold tracking-tighter text-white sm:text-8xl md:text-9xl">
              AURA <span className="text-emerald-500">V1</span>
            </h1>
            <p className="mt-4 font-mono text-sm tracking-widest text-zinc-400 uppercase">
              Scroll to discover the engineering
            </p>
          </motion.div>

          <motion.div
            style={{ opacity: useTransform(scrollYProgress, [0.4, 0.6, 0.8], [0, 1, 0]) }}
            className="absolute text-center"
          >
            <h2 className="font-sans text-4xl font-medium tracking-tight text-white sm:text-6xl">
              Precision in Every Part
            </h2>
            <p className="mt-4 max-w-md font-sans text-lg text-zinc-400">
              Thousands of components working in perfect harmony.
            </p>
          </motion.div>

          <motion.div
            style={{ opacity: useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]) }}
            className="absolute text-center"
          >
            <h2 className="font-sans text-4xl font-medium tracking-tight text-white sm:text-6xl">
              The Future of Mobility
            </h2>
            <button className="pointer-events-auto mt-8 rounded-full border border-white/20 bg-white/10 px-8 py-3 font-sans text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black">
              Reserve Yours
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
