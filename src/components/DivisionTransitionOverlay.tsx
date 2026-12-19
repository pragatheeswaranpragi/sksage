import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BANNER_DIVISIONS, DivisionId } from '../data/divisionsData';
import ResilientImage from './ResilientImage';

export interface DivisionTransitionState {
  divisionId: DivisionId;
  origin: 'split' | 'switch';
  key: number;
}

interface DivisionTransitionOverlayProps {
  transition: DivisionTransitionState | null;
}

export default function DivisionTransitionOverlay({
  transition,
}: DivisionTransitionOverlayProps) {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const division = transition ? BANNER_DIVISIONS[transition.divisionId] : null;
  const isClinic = division?.id === 'hair-clinic';

  const getInitialClipPath = (): string => {
    if (!division || !transition) return 'inset(0% 0% 0% 0%)';
    if (transition.origin === 'switch') {
      return division.side === 'left'
        ? 'inset(0% 100% 0% 0%)'
        : 'inset(0% 0% 0% 100%)';
    }
    if (isDesktop) {
      return division.side === 'left'
        ? 'inset(0% 50% 0% 0%)'
        : 'inset(0% 0% 0% 50%)';
    }
    return division.side === 'left'
      ? 'inset(0% 0% 50% 0%)'
      : 'inset(50% 0% 0% 0%)';
  };

  return (
    <AnimatePresence>
      {transition && division && (
        <motion.div
          key={transition.key}
          aria-hidden="true"
          initial={{
            clipPath: getInitialClipPath(),
            opacity: 1,
          }}
          animate={{
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
          }}
          exit={{
            opacity: 0,
            transition: { duration: 0.28, ease: [0.32, 0.72, 0, 1] },
          }}
          transition={{
            clipPath: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
          }}
          className={`fixed inset-0 z-50 pointer-events-none overflow-hidden ${
            isClinic ? 'bg-[#211715]' : 'bg-[#0D0C0E]'
          }`}
        >
          <motion.div
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <ResilientImage
              src={division.image}
              alt=""
              className={`w-full h-full object-cover ${division.objectPosition}`}
            />
            {isClinic ? (
              <>
                <div className="absolute inset-0 bg-gradient-to-t from-[#211715]/92 via-[#2E201D]/52 to-[#211715]/38" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#211715]/55 via-transparent to-transparent" />
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A090B]/94 via-[#141114]/56 to-[#0A090B]/42" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A090B]/60 via-transparent to-[#3B0A0D]/25" />
              </>
            )}
          </motion.div>

          <div
            className={`relative z-10 h-[3px] w-full ${
              isClinic
                ? 'bg-gradient-to-r from-[#C5A059] via-[#E8CFA0] to-transparent'
                : 'bg-gradient-to-r from-[#B91C24] via-[#DC2626] to-transparent'
            }`}
          />

          <div className="relative z-10 h-full max-w-[1200px] mx-auto px-6 sm:px-8 flex flex-col justify-end pb-16 sm:pb-24">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`text-xs font-semibold uppercase tracking-[0.16em] tabular-nums ${
                isClinic ? 'text-[#E8CFA0]' : 'text-[#F3B6B9]'
              }`}
            >
              {division.number} · {division.eyebrow}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.03] tracking-tight text-white"
            >
              {division.title}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
