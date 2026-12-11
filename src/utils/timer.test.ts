import { describe, expect, it } from 'vitest'
import {
  createTimer,
  formatDuration,
  getElapsed,
  getRemaining,
  isExpired,
  isRunning,
  pauseTimer,
  snapshotTimer,
  startTimer,
  timerTone,
} from './timer'

const MIN = 60_000
const T0 = 1_700_000_000_000

describe('timer', () => {
  it('starts paused with the full duration', () => {
    const t = createTimer(60 * MIN)
    expect(isRunning(t)).toBe(false)
    expect(getRemaining(t, T0 + 5 * MIN)).toBe(60 * MIN)
  })

  it('counts down from wall-clock time once started', () => {
    const t = startTimer(createTimer(60 * MIN), T0)
    expect(getRemaining(t, T0 + 10 * MIN)).toBe(50 * MIN)
    expect(getElapsed(t, T0 + 10 * MIN)).toBe(10 * MIN)
  })

  it('is correct even if ticks were skipped (throttled background tab)', () => {
    const t = startTimer(createTimer(10 * MIN), T0)
    expect(getRemaining(t, T0 + 7 * MIN + 30_000)).toBe(2 * MIN + 30_000)
  })

  it('stops counting while paused and resumes from the same point', () => {
    let t = startTimer(createTimer(30 * MIN), T0)
    t = pauseTimer(t, T0 + 5 * MIN)
    expect(getRemaining(t, T0 + 20 * MIN)).toBe(25 * MIN)
    t = startTimer(t, T0 + 20 * MIN)
    expect(getRemaining(t, T0 + 21 * MIN)).toBe(24 * MIN)
  })

  it('ignores a second start or a second pause', () => {
    const running = startTimer(createTimer(MIN), T0)
    expect(startTimer(running, T0 + 30_000)).toBe(running)
    const paused = pauseTimer(running, T0 + 10_000)
    expect(pauseTimer(paused, T0 + 50_000)).toBe(paused)
  })

  it('never goes below zero and reports expiry', () => {
    const t = startTimer(createTimer(MIN), T0)
    expect(isExpired(t, T0 + 59_999)).toBe(false)
    expect(isExpired(t, T0 + MIN)).toBe(true)
    expect(getRemaining(t, T0 + 10 * MIN)).toBe(0)
  })

  it('treats a clock that moved backwards as no time elapsed', () => {
    const t = startTimer(createTimer(MIN), T0)
    expect(getRemaining(t, T0 - 5000)).toBe(MIN)
  })

  it('snapshots for storage as paused, so a refresh resumes with the same time left', () => {
    const t = startTimer(createTimer(15 * MIN), T0)
    const saved = JSON.parse(JSON.stringify(snapshotTimer(t, T0 + 4 * MIN)))
    expect(saved).toEqual({ durationMs: 15 * MIN, remainingMs: 11 * MIN, runningSince: null })
    // Page reopened an hour later: the clock picks up at 11 minutes, not expired.
    const resumed = startTimer(saved, T0 + 64 * MIN)
    expect(getRemaining(resumed, T0 + 64 * MIN)).toBe(11 * MIN)
  })
})

describe('timerTone', () => {
  it('is normal with plenty of time left', () => expect(timerTone(30 * MIN, 60 * MIN)).toBe('normal'))
  it('warns in the last 5 minutes of a long paper', () => {
    expect(timerTone(5 * MIN, 90 * MIN)).toBe('warning')
    expect(timerTone(5 * MIN + 1, 90 * MIN)).toBe('normal')
  })
  it('warns in the last 10% of a short paper', () => {
    expect(timerTone(1.5 * MIN, 15 * MIN)).toBe('warning')
    expect(timerTone(2 * MIN, 15 * MIN)).toBe('normal')
  })
  it('is critical in the last minute', () => expect(timerTone(MIN, 60 * MIN)).toBe('critical'))
})

describe('formatDuration', () => {
  it('formats minutes and seconds', () => {
    expect(formatDuration(65_000)).toBe('1:05')
    expect(formatDuration(60 * MIN)).toBe('1:00:00')
    expect(formatDuration(90 * MIN)).toBe('1:30:00')
    expect(formatDuration(3_725_000)).toBe('1:02:05')
  })
  it('rounds partial seconds up so 0:00 only shows when time is up', () => {
    expect(formatDuration(400)).toBe('0:01')
    expect(formatDuration(0)).toBe('0:00')
    expect(formatDuration(-5000)).toBe('0:00')
  })
})
