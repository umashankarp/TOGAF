import { formatDuration, timerTone } from '../utils/timer'

interface ExamTimerProps {
  remainingMs: number
  durationMs: number
  paused: boolean
  onPause: () => void
  onResume: () => void
}

const toneClass = {
  normal: 'border-line text-ink',
  warning: 'border-flag bg-flag-soft text-flag',
  critical: 'border-fail bg-fail-soft text-fail',
}

export function ExamTimer({ remainingMs, durationMs, paused, onPause, onResume }: ExamTimerProps) {
  const tone = timerTone(remainingMs, durationMs)
  const used = Math.min(1, Math.max(0, 1 - remainingMs / durationMs))
  const minutesLeft = Math.ceil(remainingMs / 60_000)

  return (
    <div className="flex items-center gap-2">
      <div
        className={`relative flex items-center gap-2 overflow-hidden rounded border px-3 py-1.5 ${toneClass[tone]}`}
        role="timer"
        aria-label={`Time remaining ${formatDuration(remainingMs)}${paused ? ', paused' : ''}`}
      >
        <span className="absolute inset-x-0 bottom-0 h-0.5 bg-current opacity-40" style={{ width: `${used * 100}%` }} />
        <span className="text-lg font-semibold tabular-nums" aria-hidden="true">
          {formatDuration(remainingMs)}
        </span>
        {paused && <span className="text-xs font-medium">Paused</span>}
      </div>
      {/* Announce only at the warning thresholds rather than every second. */}
      <span className="sr-only" aria-live="assertive">
        {tone === 'critical' ? 'Less than one minute left' : tone === 'warning' ? `${minutesLeft} minutes left` : ''}
      </span>
      <button
        type="button"
        onClick={paused ? onResume : onPause}
        className="rounded border border-line bg-surface px-3 py-1.5 text-sm hover:border-accent"
      >
        {paused ? 'Resume' : 'Pause'}
      </button>
    </div>
  )
}
