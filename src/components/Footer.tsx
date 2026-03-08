import React from 'react';
import { Phone, FileText } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-display text-xl font-bold text-white mb-1">
              CANVAS <span className="gradient-text">ART</span>전
            </h3>
            <p className="text-sm text-zinc-500">AI 아트로 새로운 창작의 세계를 경험하세요</p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:010-8921-9536"
              className="flex items-center gap-2 text-sm text-zinc-400 hover:text-accent transition-colors"
            >
              <Phone size={14} />
              010-8921-9536
            </a>
            <span className="text-zinc-700">|</span>
            <a
              href="https://forms.gle/4t1NoXw5NoBHeD139"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-zinc-400 hover:text-accent transition-colors"
            >
              <FileText size={14} />
              신청서
            </a>
          </div>
        </div>

        <div className="section-divider my-8" />

        <p className="text-center text-xs text-zinc-600">
          &copy; 2025 CANVAS ART전. All rights reserved. | 강사: 김진수 소장 | AI 캔버스
        </p>
      </div>
    </footer>
  );
}
