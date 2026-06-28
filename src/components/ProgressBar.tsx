type ProgressBarProps = {
  completed: number
  total: number
}

export function ProgressBar({ completed, total }: ProgressBarProps) {
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="progress-wrap" aria-label={`已完成 ${completed} / ${total}`}>
      <div className="progress-copy">
        <span>行程进度</span>
        <strong>
          {completed} / {total}
        </strong>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={completed}
        aria-label={`行程进度：已完成 ${completed} 个，共 ${total} 个`}
      >
        <span style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
