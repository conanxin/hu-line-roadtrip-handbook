import type { RouteMode, Stop } from '../data/itinerary'
import { phaseGroups } from '../data/itinerary'
import { StopCard } from './StopCard'

type ItineraryTimelineProps = {
  stops: Stop[]
  mode: RouteMode
  selectedPhase: string
  searchTerm: string
  onSearchChange: (value: string) => void
  completedIds: string[]
  highlightedStopIds: string[]
  onToggleComplete: (stopId: string) => void
  onFocusStop: (stopId: string) => void
}

export function ItineraryTimeline({
  stops,
  mode,
  selectedPhase,
  searchTerm,
  onSearchChange,
  completedIds,
  highlightedStopIds,
  onToggleComplete,
  onFocusStop,
}: ItineraryTimelineProps) {
  const normalizedSearch = searchTerm.trim().toLowerCase()
  const filteredStops = stops.filter((stop) => {
    const matchesPhase = selectedPhase === 'all' || stop.phaseGroup === selectedPhase
    const haystack = [
      stop.city,
      stop.province,
      stop.phase,
      stop.phaseGroup,
      ...stop.observe,
      ...stop.food,
      ...stop.humanities,
      ...stop.sights,
    ]
      .join(' ')
      .toLowerCase()
    return matchesPhase && (!normalizedSearch || haystack.includes(normalizedSearch))
  })

  return (
    <section id="timeline" className="content-section">
      <div className="section-heading timeline-heading">
        <div>
          <h2>行程总览</h2>
          <p>
            {mode === 'deep45'
              ? '45 天深度版按完整研究停留设计，适合慢速观察。'
              : '28 天快线只保留骨架站点，压缩停留但不改变黑河—腾冲主线。'}
          </p>
        </div>
        <label className="search-box no-print">
          <span>搜索城市/关键词</span>
          <input
            id="timeline-search"
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="例如 秦岭、火山、面食、边贸"
          />
        </label>
      </div>

      <div className="timeline-list">
        {phaseGroups
          .filter((phase) => selectedPhase === 'all' || phase.id === selectedPhase)
          .map((phase) => {
            const phaseStops = filteredStops.filter((stop) => stop.phaseGroup === phase.id)
            if (phaseStops.length === 0) {
              return null
            }

            return (
              <section className="phase-section" key={phase.id}>
                <div className="phase-heading">
                  <h3>{phase.title}</h3>
                  <p>{phase.description}</p>
                </div>
                <div className="stop-stack">
                  {phaseStops.map((stop) => (
                    <StopCard
                      key={stop.id}
                      stop={stop}
                      routeStops={stops}
                      mode={mode}
                      completed={completedIds.includes(stop.id)}
                      highlighted={highlightedStopIds.includes(stop.id)}
                      onToggleComplete={onToggleComplete}
                      onFocusStop={onFocusStop}
                    />
                  ))}
                </div>
              </section>
            )
          })}
      </div>
    </section>
  )
}
