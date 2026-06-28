import { useMemo, useState } from 'react'
import type { RouteMode, Stop } from '../data/itinerary'
import { getComputedDayRange, getStopStayDays } from '../data/itinerary'
import { images } from '../data/images'
import { MediaImage } from './MediaImage'

type StopCardProps = {
  stop: Stop
  routeStops: Stop[]
  mode: RouteMode
  completed: boolean
  highlighted: boolean
  onToggleComplete: (stopId: string) => void
  onFocusStop: (stopId: string) => void
}

export function StopCard({
  stop,
  routeStops,
  mode,
  completed,
  highlighted,
  onToggleComplete,
  onFocusStop,
}: StopCardProps) {
  const [copied, setCopied] = useState(false)
  const navKeyword = useMemo(() => stop.navigationKeywords, [stop.navigationKeywords])
  const image = images[stop.imageId]
  const dayRange = getComputedDayRange(routeStops, stop.id, mode)
  const stayDays = getStopStayDays(stop, mode)
  const className = [
    'stop-card',
    completed ? 'is-completed' : '',
    highlighted ? 'is-highlighted' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const copyNavigation = async () => {
    try {
      await navigator.clipboard.writeText(navKeyword)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <article className={className} id={`stop-${stop.id}`}>
      <button
        type="button"
        className="stop-hit-area"
        onClick={() => onFocusStop(stop.id)}
        aria-label={`在地图中定位 ${stop.city}`}
      >
        <span>{dayRange}</span>
        <strong>{stop.city}</strong>
        <em>{stop.province}</em>
      </button>

      {image ? <MediaImage image={image} /> : null}

      <div className="stop-body">
        <div className="card-kicker">
          <span>{stop.phaseGroup}</span>
          <span>{stayDays} 天</span>
          <span>{difficultyLabel(stop.difficulty)}</span>
          {stop.optionalDetour ? <span>可选绕行</span> : null}
        </div>
        <h3>{stop.phase}</h3>
        <p className="why-stop">
          值得停在这里，是因为它把{stop.observe.slice(0, 3).join('、')}放在同一个现场；旅行者可以把地貌、食物、道路和城市尺度连成一条证据链。
        </p>

        <dl className="detail-list">
          <div>
            <dt>建议道路走廊</dt>
            <dd>{stop.routeFromPrevious}</dd>
          </div>
          <div>
            <dt>本段驾驶距离与时间</dt>
            <dd>{stop.drive ?? '起点，无前序驾驶段'}（估算，实际以导航为准）</dd>
          </div>
          <div>
            <dt>建议季节 / 到达时间</dt>
            <dd>{stop.bestSeason} 建议{stop.recommendedArrival}。</dd>
          </div>
          <div>
            <dt>与胡焕庸线的关系</dt>
            <dd>{stop.whyHuLine}</dd>
          </div>
        </dl>

        <TagBlock title="观察主题" items={stop.observe} />

        <div className="question-grid">
          <div>
            <h4>行前问题</h4>
            <ul>
              {stop.questions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>到达后记录</h4>
            <ul>
              <li>记录从上一站到 {stop.city} 途中村庄密度、道路等级和地貌变化。</li>
              <li>拍下一处能说明“{stop.observe[0]}”的地点，写下它和人口或产业的关系。</li>
            </ul>
          </div>
        </div>

        <details className="travel-details">
          <summary>实用驾驶与现场记录</summary>
          <dl className="compact-list">
            <div>
              <dt>导航关键词</dt>
              <dd>{stop.navigationKeywords}</dd>
            </div>
            <div>
              <dt>道路注意</dt>
              <dd>{stop.roadNotes}</dd>
            </div>
            <div>
              <dt>加油/休息/住宿</dt>
              <dd>{stop.fuelAndRest}</dd>
            </div>
          </dl>
          <TagBlock title="现场记录项" items={stop.fieldNotes} />
        </details>

        <details className="travel-details">
          <summary>景观、美食、人文与产业线索</summary>
          <TagBlock title="景观/景点" items={stop.sights} />
          <TagBlock title="美食" items={stop.food} />
          <TagBlock title="人文/历史" items={stop.humanities} />
          <TagBlock title="产业/人口/城市化观察" items={stop.populationEconomy} />
        </details>

        <details className="travel-details">
          <summary>展开观察问题</summary>
          <ul className="question-list">
            {stop.questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </details>

        <div className="reading-inline">
          <h4>适合阅读</h4>
          <div className="chip-row">
            {stop.readings.map((reading) => (
              <span className="chip" key={reading}>
                {reading}
              </span>
            ))}
          </div>
        </div>

        <div className="stop-actions no-print">
          <button type="button" className="button" onClick={() => onFocusStop(stop.id)}>
            查看地图
          </button>
          <button type="button" className="button" onClick={copyNavigation}>
            {copied ? '已复制' : '复制导航关键词'}
          </button>
          <button
            type="button"
            className="button"
            aria-pressed={completed}
            aria-label={`${stop.city}：${completed ? '已完成，点击取消完成' : '未完成，点击标记已完成'}`}
            onClick={() => onToggleComplete(stop.id)}
          >
            {completed ? '取消完成' : '标记已完成'}
          </button>
        </div>
      </div>
    </article>
  )
}

function difficultyLabel(difficulty: Stop['difficulty']): string {
  if (difficulty === 'hard') {
    return '驾驶难度：高'
  }
  if (difficulty === 'moderate') {
    return '驾驶难度：中'
  }
  return '驾驶难度：低'
}

function TagBlock({ title, items = [] }: { title: string; items?: string[] }) {
  if (items.length === 0) {
    return null
  }

  return (
    <section className="tag-block">
      <h4>{title}</h4>
      <div className="chip-row">
        {items.map((item) => (
          <span className="chip" key={item}>
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}
