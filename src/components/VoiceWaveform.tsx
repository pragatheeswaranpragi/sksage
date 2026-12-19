import { Mic, Square, Volume2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EDITORIAL_EASE } from './SectionReveal';

export type WaveformMode =
  | 'listening'
  | 'transcribing'
  | 'responding'
  | 'synthesizing'
  | 'speaking';

export const WAVE_BAR_COUNT = 22;

interface VoiceWaveformProps {
  active: boolean;
  mode: WaveformMode;
  levels: number[];
  recordingSeconds?: number;
  onStopSpeaking?: () => void;
}

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

/**
 * Symmetrical acoustic taper so outer bars naturally frame the center energy.
 */
function getCenterEnvelope(index: number, count: number): number {
  const half = (count - 1) / 2;
  const normalizedDist = Math.abs(index - half) / half; // 0 at center, 1 at edges
  return 0.42 + 0.58 * Math.cos((normalizedDist * Math.PI) / 2);
}

export default function VoiceWaveform({
  active,
  mode,
  levels,
  recordingSeconds = 0,
  onStopSpeaking,
}: VoiceWaveformProps) {
  const isUserSide = mode === 'listening' || mode === 'transcribing';
  const isLiveAudio = mode === 'listening' || mode === 'speaking';
  const canStopAudio = mode === 'speaking' || mode === 'synthesizing';

  const statusLabel =
    mode === 'listening'
      ? 'Listening'
      : mode === 'transcribing'
        ? 'Processing Voice'
        : mode === 'responding'
          ? 'Sage Responding'
          : mode === 'synthesizing'
            ? 'Preparing Voice'
            : 'Sage Speaking';

  return (
    <AnimatePresence initial={false}>
      {active && (
        <motion.div
          key="ask-sage-waveform"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
          aria-live="polite"
          className={`overflow-hidden border-t transition-colors duration-300 ${
            isUserSide
              ? 'bg-[#F3F4F6]/95 border-black/[0.06] text-[#1F2937]'
              : 'bg-[#F8F9FA]/95 border-black/[0.06] text-[#1F2937]'
          }`}
        >
          <div className="relative px-4 py-2.5 flex items-center justify-between gap-3">
            {/* Subtle ambient breathing wash across the waveform ribbon */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.22, 0.48, 0.22] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0"
              style={{
                background: isUserSide
                  ? 'radial-gradient(65% 120% at 50% 50%, rgba(75, 85, 99, 0.12), transparent 72%)'
                  : 'radial-gradient(65% 120% at 50% 50%, rgba(75, 85, 99, 0.10), transparent 72%)',
              }}
            />

            {/* Left: Subtle Pulsing Status Orb + Label */}
            <div className="relative z-10 flex items-center gap-2.5 shrink-0">
              <div className="relative w-7 h-7 flex items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.55], opacity: [0.42, 0] }}
                  transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut' }}
                  className={`absolute inset-0 rounded-full border ${
                    isUserSide ? 'border-[#4B5563]' : 'border-[#4B5563]/65'
                  }`}
                />
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.12, 1], opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                  className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center ${
                    isUserSide
                      ? 'bg-[#4B5563] text-white'
                      : 'bg-white border border-[#4B5563]/35 text-[#4B5563] shadow-[0_1px_4px_rgba(0,0,0,0.06)]'
                  }`}
                >
                  {isUserSide ? (
                    <Mic className="w-3 h-3" />
                  ) : mode === 'responding' ? (
                    <span className="w-2 h-2 rounded-full bg-[#4B5563]" />
                  ) : (
                    <Volume2 className="w-3 h-3" />
                  )}
                </motion.span>
              </div>

              <div className="flex flex-col leading-none">
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#4B5563]">
                  {statusLabel}
                </span>
                {(mode === 'listening' || (mode === 'speaking' && recordingSeconds > 0)) && (
                  <span className="mt-1 text-[11px] font-medium text-[#6E6E73] tabular-nums">
                    {formatTimer(recordingSeconds)}
                  </span>
                )}
              </div>
            </div>

            {/* Center: Symmetrical Subtle Pulsing Acoustic Waveform */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.82, 1, 0.82] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex-1 h-7 flex items-center justify-center gap-[3px] min-w-0 px-1"
            >
              {Array.from({ length: WAVE_BAR_COUNT }, (_, idx) => {
                const envelope = getCenterEnvelope(idx, WAVE_BAR_COUNT);
                const centerDist = Math.abs(idx - (WAVE_BAR_COUNT - 1) / 2);
                const rawLevel = levels[idx] ?? 0.2;
                const livePercent = Math.round(
                  Math.max(16, Math.min(96, (0.16 + rawLevel * 0.84) * envelope * 100))
                );

                // Subtle center-outward breathing pulse for non-PCM states
                const restPercent = Math.round(18 + envelope * 16);
                const peakPercent = Math.round(28 + envelope * 58);

                const barColorClass = isUserSide
                  ? centerDist < 4
                    ? 'bg-[#374151]'
                    : 'bg-[#6B7280]/70'
                  : centerDist < 4
                    ? 'bg-[#1F2937]'
                    : idx % 2 === 0
                      ? 'bg-[#4B5563]/75'
                      : 'bg-[#9CA3AF]/65';

                return (
                  <motion.span
                    key={idx}
                    animate={
                      isLiveAudio
                        ? {
                            height: `${livePercent}%`,
                            opacity: Math.max(0.55, Math.min(1, 0.55 + rawLevel * 0.45)),
                          }
                        : {
                            height: [`${restPercent}%`, `${peakPercent}%`, `${restPercent}%`],
                            opacity: [0.45, 0.92, 0.45],
                          }
                    }
                    transition={
                      isLiveAudio
                        ? { duration: 0.11, ease: 'easeOut' }
                        : {
                            duration: mode === 'responding' ? 1.55 : 1.25,
                            delay: centerDist * 0.065,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                    }
                    className={`w-[2.5px] rounded-full ${barColorClass}`}
                  />
                );
              })}
            </motion.div>

            {/* Right: Stop button when Sage is speaking audio */}
            {canStopAudio && onStopSpeaking && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={onStopSpeaking}
                aria-label="Stop Sage speaking"
                className="relative z-10 min-h-[32px] px-2.5 py-1 rounded-full bg-[#1D1D1F] hover:bg-[#323236] text-white text-[10px] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
              >
                <Square className="w-2.5 h-2.5 fill-white" />
                <span>Stop</span>
              </motion.button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
