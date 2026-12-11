import type { TimerState } from './types'

// Timer logic is kept pure (time is always passed in) so it can be unit tested
// and so the remaining time stays correct even when the browser throttles
// setInterval in a background tab.

export function createTimer(durationMs: number): TimerState {
  return { durationMs, remainingMs: durationMs, runningSince: null }
}

export function isRunning(timer: TimerState): boolean {
  return timer.runningSince !== null
}

export function getRemaining(timer: TimerState, now: number): number {
  const elapsed = timer.runningSince === null ? 0 : Math.max(0, now - timer.runningSince)
  return Math.max(0, timer.remainingMs - elapsed)
}

export function startTimer(timer: TimerState, now: number): TimerState {
  if (timer.runningSince !== null) return timer
  return { ...timer, runningSince: now }
}

export function pauseTimer(timer: TimerState, now: number): TimerState {
  if (timer.runningSince === null) return timer
  return { ...timer, remainingMs: getRemaining(timer, now), runningSince: null }
}

export function isExpired(timer: TimerState, now: number): boolean {
  return getRemaining(timer, now) <= 0
}

export function getElapsed(timer: TimerState, now: number): number {
  return timer.durationMs - getRemaining(timer, now)
}

/**
 * The state saved to localStorage. It is stored paused, so the clock stops while
 * the page is closed and picks up from the same remaining time after a refresh.
 */
export function snapshotTimer(timer: TimerState, now: number): TimerState {
  return pauseTimer(timer, now)
}

export type TimerTone = 'normal' | 'warning' | 'critical'

/** Warning in the last 10% (or last 5 minutes, whichever is shorter); critical in the last minute. */
export function timerTone(remainingMs: number, durationMs: number): TimerTone {
  if (remainingMs <= 60_000) return 'critical'
  if (remainingMs <= Math.min(durationMs * 0.1, 5 * 60_000)) return 'warning'
  return 'normal'
}

/** 65_000 → "1:05"; 3_725_000 → "1:02:05". Partial seconds round up so 0:00 means time is up. */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  const ss = String(s).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`
}
