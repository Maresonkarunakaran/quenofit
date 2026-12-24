import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, Check } from 'lucide-react';

export type PullRefreshStatus =
  | 'idle'
  | 'pulling'
  | 'armed'
  | 'refreshing'
  | 'done'
  | 'error';

export interface PullToRefreshProps {
  onRefresh: () => Promise<void>;
  children: React.ReactNode;
  threshold?: number;
  maxPull?: number;
  className?: string;
}

const RESISTANCE = 0.52;
const REFRESH_LOCK_HEIGHT = 60;
const DONE_HOLD_MS = 700;
const ERROR_HOLD_MS = 1200;

const PLATE_RADIUS = 13;
const PLATE_CIRCUMFERENCE = 2 * Math.PI * PLATE_RADIUS;

function GymPlateIcon({
  progress,
  status,
  reducedMotion,
}: {
  progress: number;
  status: PullRefreshStatus;
  reducedMotion: boolean | null;
}) {
  const arcFraction =
    status === 'refreshing' ? 0.66 : Math.min(Math.max(progress, 0.08), 1);
  const dashOffset = PLATE_CIRCUMFERENCE * (1 - arcFraction);
  const isSpinning = status === 'refreshing' && !reducedMotion;

  return (
    <motion.svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      animate={
        isSpinning
          ? { rotate: 360 }
          : { rotate: status === 'pulling' || status === 'armed' ? progress * 180 : 0 }
      }
      transition={
        isSpinning
          ? { repeat: Infinity, duration: 0.9, ease: 'linear' }
          : { type: 'spring', stiffness: 320, damping: 28 }
      }
      className="shrink-0"
    >
      {/* Subtle track ring */}
      <circle
        cx="16"
        cy="16"
        r={PLATE_RADIUS}
        stroke="#E2E8F0"
        strokeWidth="2.2"
      />

      {/* Active Signal Red progress arc */}
      <circle
        cx="16"
        cy="16"
        r={PLATE_RADIUS}
        stroke="#DC2626"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray={PLATE_CIRCUMFERENCE}
        strokeDashoffset={dashOffset}
        transform="rotate(-90 16 16)"
      />

      {/* Inner Gym Weight Plate Structure (#0F141A) */}
      <circle
        cx="16"
        cy="16"
        r="9.2"
        stroke="#0F141A"
        strokeWidth="1.5"
        fill="#F8FAFC"
      />

      {/* Two subtle vertical grip notches */}
      <rect x="10.2" y="13.5" width="1.6" height="5" rx="0.8" fill="#0F141A" />
      <rect x="20.2" y="13.5" width="1.6" height="5" rx="0.8" fill="#0F141A" />

      {/* Center circular barbell cutout */}
      <circle
        cx="16"
        cy="16"
        r="2.6"
        fill="#FFFFFF"
        stroke="#0F141A"
        strokeWidth="1.4"
      />
    </motion.svg>
  );
}

export function PullToRefresh({
  onRefresh,
  children,
  threshold = 72,
  maxPull = 110,
  className = '',
}: PullToRefreshProps) {
  const reducedMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const startYRef = useRef<number | null>(null);
  const startXRef = useRef<number | null>(null);
  const isTrackingRef = useRef(false);
  const timeoutRef = useRef<number | null>(null);

  const [status, setStatus] = useState<PullRefreshStatus>('idle');
  const [pullDistance, setPullDistance] = useState(0);

  const clearPendingReset = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingReset();
  }, [clearPendingReset]);

  const resetToIdle = useCallback(() => {
    setPullDistance(0);
    setStatus('idle');
  }, []);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (status === 'refreshing' || status === 'done') return;
    const container = scrollRef.current;
    if (!container || container.scrollTop !== 0) return;

    const touch = e.touches[0];
    startYRef.current = touch.clientY;
    startXRef.current = touch.clientX;
    isTrackingRef.current = true;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isTrackingRef.current || startYRef.current === null || startXRef.current === null) {
      return;
    }
    if (status === 'refreshing' || status === 'done') return;

    const container = scrollRef.current;
    if (!container || container.scrollTop > 0) {
      isTrackingRef.current = false;
      resetToIdle();
      return;
    }

    const touch = e.touches[0];
    const deltaY = touch.clientY - startYRef.current;
    const deltaX = touch.clientX - startXRef.current;

    // Only activate on vertical downward pull
    if (deltaY <= 0 || Math.abs(deltaX) > Math.abs(deltaY)) {
      if (pullDistance > 0) {
        resetToIdle();
      }
      return;
    }

    const damped = Math.min(deltaY * RESISTANCE, maxPull);
    setPullDistance(damped);
    setStatus(damped >= threshold ? 'armed' : 'pulling');
  };

  const handleTouchEnd = async () => {
    if (!isTrackingRef.current) return;
    isTrackingRef.current = false;
    startYRef.current = null;
    startXRef.current = null;

    if (status === 'refreshing' || status === 'done') return;

    if (pullDistance >= threshold) {
      clearPendingReset();
      setStatus('refreshing');
      setPullDistance(REFRESH_LOCK_HEIGHT);

      try {
        await onRefresh();
        setStatus('done');
        timeoutRef.current = window.setTimeout(() => {
          resetToIdle();
        }, DONE_HOLD_MS);
      } catch {
        setStatus('error');
        timeoutRef.current = window.setTimeout(() => {
          resetToIdle();
        }, ERROR_HOLD_MS);
      }
    } else {
      resetToIdle();
    }
  };

  const progress = Math.min(pullDistance / threshold, 1);
  const indicatorHeight =
    status === 'idle'
      ? 0
      : status === 'refreshing' || status === 'done' || status === 'error'
        ? REFRESH_LOCK_HEIGHT
        : pullDistance;

  const labelByStatus: Record<PullRefreshStatus, string> = {
    idle: '',
    pulling: 'Pull to refresh',
    armed: 'Release to sync',
    refreshing: 'Syncing branch data...',
    done: 'Updated',
    error: 'Sync failed — try again',
  };

  return (
    <div className={`relative flex h-full w-full flex-col overflow-hidden ${className}`}>
      {/* Frosted Pill Indicator */}
      <motion.div
        aria-live="polite"
        initial={false}
        animate={{
          height: indicatorHeight,
          opacity: status === 'idle' ? 0 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 360,
          damping: 32,
        }}
        className="pointer-events-none flex w-full shrink-0 items-center justify-center overflow-hidden"
      >
        <div
          className="inline-flex items-center gap-2.5 rounded-full border bg-white/90 px-3.5 py-1.5 backdrop-blur-md transition-shadow"
          style={{
            borderColor:
              status === 'armed' || status === 'refreshing'
                ? 'rgba(220, 38, 38, 0.35)'
                : status === 'done'
                  ? 'rgba(22, 163, 74, 0.35)'
                  : '#E2E8F0',
            boxShadow:
              status === 'armed' || status === 'refreshing'
                ? '0 6px 20px rgba(220, 38, 38, 0.22)'
                : '0 4px 14px rgba(15, 20, 26, 0.08)',
          }}
        >
          {status === 'done' ? (
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#16A34A]/15 text-[#16A34A]">
              <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </span>
          ) : status === 'error' ? (
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DC2626]/15 text-[#DC2626]">
              <AlertCircle className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </span>
          ) : (
            <GymPlateIcon
              progress={progress}
              status={status}
              reducedMotion={reducedMotion}
            />
          )}

          <span
            className={`text-xs font-semibold tracking-tight ${
              status === 'error'
                ? 'text-[#DC2626]'
                : status === 'done'
                  ? 'text-[#16A34A]'
                  : 'text-[#0F141A]'
            }`}
          >
            {labelByStatus[status]}
          </span>
        </div>
      </motion.div>

      {/* Scrollable Container */}
      <div
        ref={scrollRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        className="flex-1 overflow-y-auto overscroll-y-contain"
      >
        <div className="pb-28">{children}</div>
      </div>
    </div>
  );
}
