import { getRouteSegmentsByMode } from '../data/routeSegments'
import type { RouteMode } from '../data/itinerary'

type DrivingTableProps = {
  mode: RouteMode
  onFocusStop: (stopId: string) => void
}

export function DrivingTable({ mode, onFocusStop }: DrivingTableProps) {
  const segments = getRouteSegmentsByMode(mode)

  return (
    <section className="content-section driving-section">
      <div className="section-heading">
        <h2>分段驾驶表</h2>
        <p>路线为研究旅行走廊示意，实际驾驶请以实时导航为准。点击任一分段可在地图定位到终点。</p>
      </div>
      <div className="driving-table-wrap">
        <table className="driving-table">
          <caption className="sr-only">分段驾驶表，按行点击或按 Enter 可定位到终点城市</caption>
          <thead>
            <tr>
              <th>起点</th>
              <th>终点</th>
              <th>建议道路走廊</th>
              <th>估算距离</th>
              <th>估算驾驶时间</th>
              <th>建议拆分方式</th>
              <th>观察重点</th>
              <th>难度</th>
            </tr>
          </thead>
          <tbody>
            {segments.map((segment) => (
              <tr
                key={segment.id}
                tabIndex={0}
                aria-label={`定位到 ${segment.to}`}
                onClick={() => onFocusStop(segment.toId)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    onFocusStop(segment.toId)
                  }
                }}
              >
                <td data-label="起点">{segment.from}</td>
                <td data-label="终点">
                  <strong>{segment.to}</strong>
                </td>
                <td data-label="建议道路走廊">{segment.corridor}</td>
                <td data-label="估算距离">{segment.distance}</td>
                <td data-label="估算驾驶时间">{segment.driveTime}</td>
                <td data-label="建议拆分方式">{segment.splitAdvice}</td>
                <td data-label="观察重点">{segment.focus.join(' / ')}</td>
                <td data-label="难度">
                  <span className={`difficulty-pill ${segment.difficulty}`}>
                    {difficultyLabel(segment.difficulty)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function difficultyLabel(difficulty: string): string {
  if (difficulty === 'hard') {
    return '高'
  }
  if (difficulty === 'moderate') {
    return '中'
  }
  return '低'
}
