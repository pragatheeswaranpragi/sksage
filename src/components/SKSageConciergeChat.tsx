import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TREATMENTS } from '../data/clinicData';
import { EDITORIAL_EASE, MOBILE_SPRING } from './SectionReveal';

interface SuggestedAction {
  label: string;
  path: string;
  treatmentSlug?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  actions?: SuggestedAction[];
  followUps?: string[];
}

type ConciergeLanguage = 'en' | 'ta';

interface SKSageConciergeChatProps {
  currentPath: string;
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: () => void;
}

function getWelcomeMessage(lang: ConciergeLanguage): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    text:
      lang === 'ta'
        ? 'வணக்கம்! SK Sage Hair & Skin Clinic-க்கு வரவேற்கிறோம். Hair & skin treatments, protocol விவரங்கள் மற்றும் consultation booking பற்றி கேளுங்கள்.'
        : 'Welcome to SK Sage. Ask me about our Hair Studio, Skin & Hair Clinic protocols, session details, or booking a private consultation.',
  };
}

function getStarterPromptsForPath(currentPath: string, lang: ConciergeLanguage): string[] {
  if (lang === 'ta') {
    if (currentPath === '/hair-studio') {
      return [
        'Hair Patch & PRP treatment விவரம் என்ன?',
        'Silk-Base Wig vs Topper எது best?',
        'Free Hair Consultation book செய்ய வேண்டும்',
      ];
    }
    if (currentPath === '/skin-clinic') {
      return [
        'HydraFacial MD & Laser session விவரம்?',
        'Pigmentation & scar-க்கு best treatment?',
        'Free Skin Consultation book செய்ய வேண்டும்',
      ];
    }
    return [
      'Hair Patch, Systems & PRP விவரம் என்ன?',
      'Skin glow & laser treatments எவை?',
      'Chennai / Coimbatore branch Free Consult book',
    ];
  }

  if (currentPath.startsWith('/treatments/')) {
    const slug = currentPath.slice('/treatments/'.length);
    const treatment = TREATMENTS.find((t) => t.slug === slug);
    if (treatment) {
      return [
        `Session time & downtime for ${treatment.name}?`,
        `Who is ${treatment.name} ideal for?`,
        `Book a consult for ${treatment.name}`,
      ];
    }
  }

  if (currentPath === '/hair-studio') {
    return [
      'Compare Silk-Base Wigs vs Swiss-Lace Toppers',
      'PRP & Hair Infusion session time & timeline',
      'Book a Hair Studio consultation',
    ];
  }

  if (currentPath === '/skin-clinic') {
    return [
      'HydraFacial MD vs Chemical Peel—session & downtime?',
      'Best clinical treatment for pigmentation or scars?',
      'Book a Skin Clinic consultation',
    ];
  }

  return [
    'Tell me about Non-Surgical Hair Replacement & Patches',
    'Which skin rejuvenation & laser treatments do you offer?',
    'Book a private consultation in Chennai or Coimbatore',
  ];
}

export default function SKSageConciergeChat({
  currentPath,
  onNavigate,
  onOpenQuickBooking,
}: SKSageConciergeChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [preferredLanguage, setPreferredLanguage] = useState<ConciergeLanguage>('en');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [getWelcomeMessage('en')]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const preferredLanguageRef = useRef<ConciergeLanguage>('en');
  preferredLanguageRef.current = preferredLanguage;

  const starterPrompts = useMemo(
    () => getStarterPromptsForPath(currentPath, preferredLanguage),
    [currentPath, preferredLanguage]
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !scrollRef.current) return;
    scrollRef.current.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [isOpen, messages, isLoading]);

  const handleLanguageChange = (nextLang: ConciergeLanguage) => {
    if (nextLang === preferredLanguage) return;
    setPreferredLanguage(nextLang);
    preferredLanguageRef.current = nextLang;
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [getWelcomeMessage(nextLang)];
      }
      return prev;
    });
  };

  const sendMessage = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || isLoading) return;

      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };

      const nextHistory = [...messages, userMessage];
      setMessages(nextHistory);
      setInput('');
      setErrorMsg(null);
      setIsLoading(true);

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            currentPath,
            preferredLanguage: preferredLanguageRef.current,
            messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          }),
        });

        const data = (await response.json()) as {
          reply?: string;
          suggestedActions?: SuggestedAction[];
          followUpPrompts?: string[];
          error?: string;
        };

        if (!response.ok || !data.reply) {
          throw new Error(data.error || 'Could not reach the Ask Sage desk right now.');
        }

        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            text: data.reply as string,
            actions: Array.isArray(data.suggestedActions) ? data.suggestedActions : [],
            followUps: Array.isArray(data.followUpPrompts) ? data.followUpPrompts : [],
          },
        ]);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Something went wrong. Please try again.';
        setErrorMsg(message);
      } finally {
        setIsLoading(false);
      }
    },
    [currentPath, isLoading, messages]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const hasUserInteracted = messages.some((m) => m.role === 'user');
  const lastMessageId = messages[messages.length - 1]?.id;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="Ask Sage Concierge Chat"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={MOBILE_SPRING}
            className="w-[calc(100vw-2rem)] sm:w-[400px] max-h-[min(78dvh,640px)] flex flex-col rounded-[26px] bg-white border border-[#E7E5EB] shadow-[0_24px_64px_rgba(47,49,54,0.16)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3.5 bg-[#FCF7F9] border-b border-[#F1D4DF]/65">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-full bg-[#36383E] text-[#F1D4DF] inline-flex items-center justify-center shrink-0">
                  <span className="font-display text-lg font-semibold leading-none">S</span>
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-[#2F3136] leading-tight">
                    Ask Sage
                  </h2>
                  <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#7A4F60] truncate">
                    {isLoading ? 'Consulting protocols...' : 'Treatment & Suite Concierge'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <div
                  role="group"
                  aria-label="Language preference"
                  className="h-8 p-0.5 rounded-full bg-[#F1F1F4] border border-[#E5E5EA] inline-flex items-center"
                >
                  <button
                    type="button"
                    onClick={() => handleLanguageChange('en')}
                    className={`h-7 px-2 rounded-full text-[10px] font-semibold tracking-wider transition-colors cursor-pointer ${
                      preferredLanguage === 'en'
                        ? 'bg-white text-[#2F3136] shadow-[0_1px_3px_rgba(47,49,54,0.08)]'
                        : 'text-[#6B6E77] hover:text-[#2F3136]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLanguageChange('ta')}
                    className={`h-7 px-2 rounded-full text-[10px] font-semibold transition-colors cursor-pointer ${
                      preferredLanguage === 'ta'
                        ? 'bg-white text-[#7A4F60] shadow-[0_1px_3px_rgba(47,49,54,0.08)]'
                        : 'text-[#6B6E77] hover:text-[#2F3136]'
                    }`}
                  >
                    தமிழ்
                  </button>
                </div>

                {hasUserInteracted && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessages([getWelcomeMessage(preferredLanguageRef.current)]);
                      setErrorMsg(null);
                    }}
                    aria-label="Reset conversation"
                    title="New conversation"
                    className="h-8 w-8 rounded-full inline-flex items-center justify-center bg-white border border-[#E5E5EA] hover:border-[#F1D4DF] text-[#6B6E77] hover:text-[#2F3136] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Ask Sage"
                  title="Close"
                  className="h-8 w-8 rounded-full bg-white border border-[#E5E5EA] hover:border-[#F1D4DF] text-[#2F3136] hover:text-[#7A4F60] transition-colors cursor-pointer inline-flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 overscroll-contain bg-white"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const isLatestAssistant = !isUser && msg.id === lastMessageId;

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="space-y-2.5"
                  >
                    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[90%] px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                          isUser
                            ? 'bg-[#36383E] text-white rounded-2xl rounded-br-xs shadow-[0_2px_10px_rgba(47,49,54,0.12)]'
                            : 'bg-[#F6F6F8] border border-[#EBEBF0] text-[#2F3136] rounded-2xl rounded-tl-xs'
                        }`}
                      >
                        {!isUser && (
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7A4F60] mb-1">
                            Sage Specialist Guidance
                          </p>
                        )}
                        <p>{msg.text}</p>

                        {!isUser && msg.actions && msg.actions.length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-[#E6E6EB] flex flex-wrap gap-2">
                            {msg.actions.map((action) => (
                              <button
                                key={`${action.path}-${action.label}`}
                                type="button"
                                onClick={() => {
                                  setIsOpen(false);
                                  onNavigate(action.path, action.treatmentSlug);
                                }}
                                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-white border border-[#E5E5EA] text-[#2F3136] hover:bg-[#36383E] hover:border-[#36383E] hover:text-white rounded-full transition-colors cursor-pointer"
                              >
                                <span>{action.label}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {isLatestAssistant &&
                      hasUserInteracted &&
                      !isLoading &&
                      msg.followUps &&
                      msg.followUps.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pl-1">
                          {msg.followUps.map((followUp) => (
                            <button
                              key={followUp}
                              type="button"
                              onClick={() => void sendMessage(followUp)}
                              className="text-left text-xs px-3 py-2 bg-[#F6F6F8] border border-[#E6E6EB] hover:border-[#F1D4DF] text-[#5D6068] hover:text-[#2F3136] rounded-xl transition-colors cursor-pointer"
                            >
                              {followUp}
                            </button>
                          ))}
                        </div>
                      )}
                  </motion.div>
                );
              })}

              {!hasUserInteracted && (
                <div className="pt-1 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7F828B]">
                    Popular Inquiries
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {starterPrompts.map((prompt, idx) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="group w-full text-left text-xs px-3.5 py-2.5 bg-[#F6F6F8] border border-[#EBEBF0] hover:border-[#F1D4DF] hover:bg-[#FCF7F9] text-[#2F3136] rounded-xl transition-colors flex items-center justify-between gap-2.5 cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="font-display text-sm font-semibold text-[#7A4F60] tabular-nums shrink-0">
                            0{idx + 1}
                          </span>
                          <span className="leading-snug">{prompt}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#7F828B] group-hover:text-[#7A4F60] shrink-0 transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="px-4 py-2.5 text-xs bg-[#F6F6F8] border border-[#EBEBF0] rounded-xl text-[#6B6E77] inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7A4F60] animate-pulse" />
                    <span>Consulting SK Sage treatment protocols...</span>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="px-4 py-3 text-xs bg-[#FEF3F2] border border-[#B42318]/20 rounded-xl text-[#B42318] space-y-2"
                >
                  <p className="leading-relaxed">{errorMsg}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      if (onOpenQuickBooking) {
                        onOpenQuickBooking();
                      } else {
                        onNavigate('/contact');
                      }
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#2F3136] bg-white border border-[#E5E5EA] hover:border-[#F1D4DF] px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    <span>Book Your Consultation</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#7A4F60]" />
                  </button>
                </div>
              )}
            </div>

            {/* Composer Footer */}
            <div className="border-t border-[#ECEBEF] bg-[#F7F7F9] p-3 sm:p-3.5 space-y-2.5">
              <form onSubmit={handleSubmit} className="flex items-stretch gap-2">
                <label htmlFor="sksage-chat-input" className="sr-only">
                  Ask Sage a question
                </label>
                <textarea
                  id="sksage-chat-input"
                  rows={2}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    preferredLanguage === 'ta'
                      ? 'சிகிச்சைகள், நேரம் அல்லது முன்பதிவு பற்றி கேளுங்கள்...'
                      : 'Ask about SK Sage treatments, suites, or booking...'
                  }
                  disabled={isLoading}
                  className="flex-1 min-w-0 min-h-[48px] max-h-[92px] resize-none px-3.5 py-2.5 text-base sm:text-sm bg-white text-[#2F3136] placeholder:text-[#7F828B]/75 border border-[#E5E5EA] rounded-xl focus:outline-none focus:border-[#D9A7BC]"
                />

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.96 }}
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                  className="min-h-[48px] px-4 rounded-xl inline-flex items-center justify-center gap-1.5 bg-[#36383E] hover:bg-[#494C54] disabled:bg-[#EAEAEF] disabled:text-[#8E919A] text-white text-xs font-semibold tracking-[0.1em] uppercase transition-colors shrink-0 cursor-pointer whitespace-nowrap"
                >
                  <span>Send</span>
                  <Send className="w-3.5 h-3.5" />
                </motion.button>
              </form>

              <div className="flex items-center justify-end px-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    if (onOpenQuickBooking) {
                      onOpenQuickBooking();
                    } else {
                      onNavigate('/contact');
                    }
                  }}
                  className="text-[11px] font-semibold text-[#7A4F60] hover:text-[#2F3136] underline underline-offset-2 cursor-pointer whitespace-nowrap"
                >
                  Book Your Consultation
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Single Clean Floating Ask Sage Chat Button */}
      <motion.button
        type="button"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Ask Sage' : 'Open Ask Sage Chat'}
        className={`relative rounded-full bg-[#36383E]/95 backdrop-blur-2xl hover:bg-[#494C54] text-white shadow-[0_10px_28px_rgba(47,49,54,0.16)] border border-[#F1D4DF]/40 inline-flex items-center justify-center transition-colors duration-150 cursor-pointer whitespace-nowrap ${
          isOpen ? 'w-12 h-12' : 'group min-h-[48px] pl-2.5 pr-4 py-2 gap-2.5'
        }`}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <>
            <span className="w-8 h-8 rounded-full bg-white text-[#36383E] inline-flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
              <MessageSquare className="w-4 h-4 text-[#7A4F60]" />
            </span>
            <span className="flex flex-col items-start text-left leading-none">
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-white">
                Ask Sage
              </span>
              <span className="hidden sm:block text-[10px] tracking-[0.12em] uppercase text-[#F1D4DF]/90 mt-0.5">
                Chat
              </span>
            </span>
          </>
        )}
      </motion.button>
    </div>
  );
}
