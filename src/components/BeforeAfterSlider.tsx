import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import ResilientImage from './ResilientImage';
import { MOBILE_SPRING } from './SectionReveal';

interface BeforeAfterSliderProps {
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  beforeAlt,
  afterImage,
  afterAlt,
  beforeLabel = 'Before',
  afterLabel = 'After',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, Math.round(raw)));
    setPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 3;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Before and after transformation comparison slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={position}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-black/[0.08] bg-[#EAECEF] select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B5563]"
      >
        {/* After Layer (Base) */}
        <div className="absolute inset-0">
          <ResilientImage
            src={afterImage}
            alt={afterAlt}
            fallbackLabel={afterLabel}
            className="w-full h-full object-cover pointer-events-none"
          />
        </div>

        {/* Before Layer (Clipped via clip-path for zero layout reflow) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ResilientImage
            src={beforeImage}
            alt={beforeAlt}
            fallbackLabel={beforeLabel}
            className="w-full h-full object-cover pointer-events-none"
          />
        </div>

        {/* Architectural Corner Captions */}
        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-md border border-black/[0.08] text-[#1D1D1F] text-[11px] font-semibold tracking-wide pointer-events-none transition-opacity duration-150 shadow-xs"
          style={{ opacity: position > 14 ? 1 : 0 }}
        >
          {beforeLabel}
        </div>
        <div
          className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#1D1D1F]/90 backdrop-blur-md text-white font-semibold text-[11px] tracking-wide pointer-events-none transition-opacity duration-150 shadow-xs"
          style={{ opacity: position < 86 ? 1 : 0 }}
        >
          {afterLabel}
        </div>

        {/* GPU-composited Split Handle Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ transform: `translate3d(${position}%, 0, 0)` }}
        >
          <div className="absolute top-0 bottom-0 left-0 w-0.5 bg-white/95 shadow-sm -translate-x-1/2" />
          <div
            className={`absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/95 backdrop-blur-md text-[#1D1D1F] border border-black/[0.1] shadow-[0_4px_16px_rgba(0,0,0,0.18)] flex items-center justify-center transition-transform duration-150 ${
              isDragging ? 'scale-110' : 'scale-100'
            }`}
          >
            <MoveHorizontal className="w-4 h-4 text-[#374151]" strokeWidth={2} />
          </div>
        </div>
      </div>

      {/* Quick Preset Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-[#6E6E73]">
        <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-[#ECECF0] border border-black/[0.06] rounded-xl w-full sm:w-auto">
          {[
            { label: 'Before', value: 92 },
            { label: '50 / 50', value: 50 },
            { label: 'After', value: 8 },
          ].map((preset) => {
            const active = Math.abs(position - preset.value) <= 6;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPosition(preset.value)}
                className={`relative z-10 min-h-[38px] px-3 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap text-center cursor-pointer ${
                  active ? 'text-[#1D1D1F] font-semibold' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="slider-preset-tab"
                    transition={MOBILE_SPRING}
                    className="absolute inset-0 rounded-lg bg-white border border-black/[0.06] shadow-[0_1px_4px_rgba(0,0,0,0.08)] -z-10"
                  />
                )}
                {preset.label}
              </button>
            );
          })}
        </div>

        <span className="tabular-nums text-center sm:text-right">
          Drag slider to compare ({position}% / {100 - position}%)
        </span>
      </div>
    </div>
  );
}
