import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { Timeframe } from '../types/trading';
import {
  isDialSoundEnabled,
  playLuggageLockClick,
  setDialSoundEnabled,
} from '../utils/soundEffects';

export type DialTimeframeValue = 'all' | Timeframe;

interface TimeframeDialBarProps {
  options: DialTimeframeValue[];
  value: DialTimeframeValue;
  onChange: (next: DialTimeframeValue) => void;
}

const TF_META: Record<
  DialTimeframeValue,
  { code: string; hint: string }
> = {
  all: { code: 'ALL', hint: 'الكل' },
  '5m': { code: '5M', hint: 'سكالب سريع' },
  '15m': { code: '15M', hint: 'سكالبينج' },
  '1h': { code: '1H', hint: 'يومي' },
  '4h': { code: '4H', hint: 'سوينغ' },
  '1d': { code: '1D', hint: 'اتجاه عام' },
};

export const TimeframeDialBar: React.FC<TimeframeDialBarProps> = ({
  options,
  value,
  onChange,
}) => {
  const [soundOn, setSoundOn] = useState<boolean>(() => isDialSoundEnabled());
  const dragStartXRef = useRef<number | null>(null);
  const lastStepIndexRef = useRef<number>(Math.max(0, options.indexOf(value)));
  const lastWheelAtRef = useRef<number>(0);

  const activeIndex = Math.max(0, options.indexOf(value));

  const selectByIndex = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(options.length - 1, nextIdx));
    const target = options[clamped];
    if (!target || target === value) return;
    const pitch = 0.94 + clamped * 0.035;
    playLuggageLockClick(pitch);
    onChange(target);
  };

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setDialSoundEnabled(next);
    if (next) {
      playLuggageLockClick(1.08);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartXRef.current = e.clientX;
    lastStepIndexRef.current = activeIndex;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    const stepOffset = Math.trunc(deltaX / 44);
    if (stepOffset !== 0) {
      // Visual bar runs LTR for precision dial notches
      const targetIdx = Math.max(
        0,
        Math.min(options.length - 1, lastStepIndexRef.current - stepOffset)
      );
      if (targetIdx !== activeIndex) {
        dragStartXRef.current = e.clientX;
        lastStepIndexRef.current = targetIdx;
        selectByIndex(targetIdx);
      }
    }
  };

  const handlePointerUp = () => {
    dragStartXRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastWheelAtRef.current < 90) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 8) return;
    lastWheelAtRef.current = now;
    const dir = delta > 0 ? 1 : -1;
    selectByIndex(activeIndex + dir);
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#121216] border border-slate-200 dark:border-white/10 px-3 py-2.5 sm:px-4">
      <div className="flex items-center justify-between gap-2.5 flex-wrap sm:flex-nowrap">
        {/* Label & Active Readout */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold text-[#0F172A] dark:text-white whitespace-nowrap">
            الإطار الزمني
          </span>
          <span className="text-slate-300 dark:text-white/20" aria-hidden="true">
            ·
          </span>
          <span className="text-[11px] font-medium text-slate-500 dark:text-[#94A3B8] whitespace-nowrap">
            {TF_META[value].hint}
          </span>
        </div>

        {/* Mechanical Luggage-Lock Dial Track */}
        <div
          dir="ltr"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={handleWheel}
          className="relative flex-1 w-full sm:w-auto min-w-0 flex items-center gap-1.5 select-none touch-pan-y"
          role="radiogroup"
          aria-label="اختيار الإطار الزمني"
        >
          {/* Left Stepper Detent */}
          <button
            type="button"
            onClick={() => selectByIndex(activeIndex - 1)}
            disabled={activeIndex <= 0}
            aria-label="الإطار السابق"
            className="w-8 h-9 rounded-lg border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#09090B] text-slate-600 dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white hover:border-[#0055FF]/40 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Knurled Recessed Wheel Housing */}
          <div className="relative flex-1 min-w-0 rounded-xl bg-gradient-to-b from-slate-200/80 via-slate-100 to-slate-200/80 dark:from-[#070709] dark:via-[#0D0E13] dark:to-[#070709] border border-slate-300/90 dark:border-white/15 p-1 shadow-inner overflow-x-auto no-scrollbar">
            {/* Subtle Machined Knurl Ruler Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-2 top-0.5 h-1 opacity-35 dark:opacity-25 bg-[repeating-linear-gradient(90deg,currentColor_0px,currentColor_1px,transparent_1px,transparent_6px)] text-slate-500 dark:text-slate-400"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-2 bottom-0.5 h-1 opacity-35 dark:opacity-25 bg-[repeating-linear-gradient(90deg,currentColor_0px,currentColor_1px,transparent_1px,transparent_6px)] text-slate-500 dark:text-slate-400"
            />

            <div className="relative grid gap-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(52px, 1fr))` }}>
              {options.map((tf, idx) => {
                const isActive = tf === value;
                const meta = TF_META[tf];
                return (
                  <button
                    key={tf}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => selectByIndex(idx)}
                    className={`relative h-9 rounded-lg font-mono-num tabular-nums transition-all duration-150 ease-out flex flex-col items-center justify-center cursor-pointer whitespace-nowrap px-2 ${
                      isActive
                        ? 'bg-gradient-to-b from-[#1E293B] to-[#0F172A] dark:from-[#262936] dark:to-[#14161D] text-white border border-[#0055FF]/70 shadow-[0_2px_8px_rgba(0,85,255,0.22),inset_0_1px_0_rgba(255,255,255,0.18)] scale-[1.02]'
                        : 'text-slate-600 dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/[0.04]'
                    }`}
                  >
                    {/* Active Detent Notch Pin */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute top-0.5 left-1/2 -translate-x-1/2 w-3 h-[2px] rounded-full bg-[#3B82F6]"
                      />
                    )}
                    <span className="text-xs font-bold tracking-wide leading-none">
                      {meta.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Stepper Detent */}
          <button
            type="button"
            onClick={() => selectByIndex(activeIndex + 1)}
            disabled={activeIndex >= options.length - 1}
            aria-label="الإطار التالي"
            className="w-8 h-9 rounded-lg border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#09090B] text-slate-600 dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white hover:border-[#0055FF]/40 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mechanical Sound Mute/Unmute Switch */}
        <button
          type="button"
          onClick={handleToggleSound}
          title={soundOn ? 'كتم صوت قرص الفريمات' : 'تفعيل صوت قرص الفريمات'}
          aria-label={soundOn ? 'كتم الصوت' : 'تفعيل الصوت'}
          className={`h-9 px-2.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
            soundOn
              ? 'border-[#0055FF]/30 bg-[#0055FF]/8 text-[#0055FF]'
              : 'border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#09090B] text-slate-400'
          }`}
        >
          {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span className="hidden md:inline text-[11px]">{soundOn ? 'صوت القرص' : 'صامت'}</span>
        </button>
      </div>
    </div>
  );
};
