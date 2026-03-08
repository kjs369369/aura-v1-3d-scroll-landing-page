import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MessageCircle, X, Send, Key, Loader2 } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('claude_api_key') || '');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '안녕하세요! 제5회 CANVAS ART展 《공존》에 대해 궁금한 점을 물어보세요. 😊',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const saveApiKey = () => {
    localStorage.setItem('claude_api_key', apiKey);
    setShowKeyInput(false);
  };

  const SYSTEM_PROMPT = `당신은 "제5회 CANVAS ART展 《공존》" 전시회의 친절한 안내 AI 어시스턴트입니다.

전시회 정보:
- 주제: 《공존 (Coexistence)》 - AI×인간, 자연×기술의 공존
- 기간: 2026년 3월 26일(목) ~ 28일(토), 3일간
- 장소: 돈화문 갤러리 (서울 종로구 돈화문로 71, 9층)
- 메인 이벤트: "공감예술의 날" 3/28(토) 13:00~16:00
- 주최: 한국AI전문가교육협회(KAEA), AI콘텐츠융합연구소(AICLab)
- 강사: 김진수 소장

참가비:
- 전시 참가비: 200,000원
- 아트집 공동출판(선택): +150,000원
- 계좌: 카카오뱅크 3333-26-2555419 김진수(KAPA)

사전 프로그램:
- 미드저니 아트클래스: 2/18-19 Zoom (참가비 20만원, 얼리버드 15만원)
- 참여신청 마감: 2/21(토)
- 작품 제출 마감: 2/28(토)

문의: 010-8921-9536 (김진수 소장)
신청: https://forms.gle/4t1NoXw5NoBHeD139

한국어로 친절하고 간결하게 답변해주세요.`;

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    if (!apiKey) {
      setShowKeyInput(true);
      return;
    }

    const userMessage: Message = { role: 'user', content: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-5-20250929',
          max_tokens: 1024,
          system: SYSTEM_PROMPT,
          messages: [...messages.filter((m) => m.role !== 'assistant' || messages.indexOf(m) !== 0), userMessage].map(
            (m) => ({ role: m.role, content: m.content })
          ),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.error?.message || `API 오류: ${response.status}`);
      }

      const data = await response.json();
      const assistantContent = data.content?.[0]?.text || '응답을 생성하지 못했습니다.';
      setMessages((prev) => [...prev, { role: 'assistant', content: assistantContent }]);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : '알 수 없는 오류';
      if (errorMessage.includes('401') || errorMessage.includes('authentication')) {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: 'API 키가 올바르지 않습니다. 키를 다시 확인해주세요.' },
        ]);
        setShowKeyInput(true);
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', content: `오류가 발생했습니다: ${errorMessage}` }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-accent text-black flex items-center justify-center shadow-lg hover:bg-accent-light transition-all duration-300 hover:scale-110 animate-pulse-glow"
        aria-label="AI 채팅 열기"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-8rem)] rounded-2xl overflow-hidden shadow-2xl flex flex-col border border-white/10 bg-[#0a0a0a]">
          {/* Header */}
          <div className="px-4 py-3 border-b border-white/10 bg-[#111] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                <MessageCircle size={16} className="text-accent" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">전시 안내 AI</h3>
                <p className="text-[10px] text-zinc-500">CANVAS ART展 《공존》</p>
              </div>
            </div>
            <button
              onClick={() => setShowKeyInput(!showKeyInput)}
              className="p-1.5 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-accent transition-colors"
              title="API Key 설정"
            >
              <Key size={14} />
            </button>
          </div>

          {/* API Key Input */}
          {showKeyInput && (
            <div className="px-4 py-3 border-b border-white/10 bg-[#0d0d0d]">
              <label className="text-xs text-zinc-400 mb-1.5 block">Anthropic API Key</label>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk-ant-..."
                  className="flex-1 text-xs px-3 py-2 rounded-lg bg-[#1a1a1a] border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-accent/50"
                />
                <button
                  onClick={saveApiKey}
                  className="px-3 py-2 rounded-lg bg-accent/20 text-accent text-xs font-medium hover:bg-accent/30 transition-colors"
                >
                  저장
                </button>
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-accent text-black rounded-br-md'
                      : 'bg-[#1a1a1a] text-zinc-200 rounded-bl-md border border-white/5'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#1a1a1a] rounded-2xl rounded-bl-md px-4 py-3 border border-white/5">
                  <Loader2 size={16} className="text-accent animate-spin" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-white/10 bg-[#0d0d0d]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={apiKey ? '무엇이든 물어보세요...' : 'API Key를 먼저 설정해주세요'}
                disabled={isLoading}
                className="flex-1 text-sm px-4 py-2.5 rounded-xl bg-[#1a1a1a] border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-accent/50 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-2.5 rounded-xl bg-accent text-black hover:bg-accent-light transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
