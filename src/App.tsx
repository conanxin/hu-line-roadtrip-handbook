import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  getModeLabel,
  getStopsByMode,
  itinerary,
  phaseGroups,
  type RouteMode,
} from './data/itinerary'
import { sourceNotes } from './data/sources'
import { DrivingTable } from './components/DrivingTable'
import { ExportButtons } from './components/ExportButtons'
import { Hero } from './components/Hero'
import { ItineraryTimeline } from './components/ItineraryTimeline'
import { MapPanel } from './components/MapPanel'
import { ObservationChecklist } from './components/ObservationChecklist'
import { ProgressBar } from './components/ProgressBar'
import { ReadingList } from './components/ReadingList'
import { RouteReadingGuide } from './components/RouteReadingGuide'
import { UnderstandingHuLine } from './components/UnderstandingHuLine'
import { getEstimatedDistance } from './utils/geo'
import { useLocalStorageState } from './utils/storage'

function App() {
  const [mode, setMode] = useLocalStorageState<RouteMode>('huLineMode', 'deep45')
  const [completedIds, setCompletedIds] = useLocalStorageState<string[]>(
    'huLineCompletedStops',
    [],
  )
  const [selectedPhase, setSelectedPhase] = useState('all')
  const [markerFilterEnabled, setMarkerFilterEnabled] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeStopId, setActiveStopId] = useState<string | null>(null)
  const [highlightedStopIds, setHighlightedStopIds] = useState<string[]>([])
  const [hashStopId, setHashStopId] = useState(() => readStopHash())

  const stops = useMemo(() => getStopsByMode(mode), [mode])
  const printDate = useMemo(() => new Date().toISOString().slice(0, 10), [])
  const completedVisibleCount = useMemo(
    () => stops.filter((stop) => completedIds.includes(stop.id)).length,
    [completedIds, stops],
  )
  const totalKm = useMemo(() => getEstimatedDistance(stops), [stops])

  const toggleComplete = useCallback(
    (stopId: string) => {
      setCompletedIds((current) =>
        current.includes(stopId)
          ? current.filter((id) => id !== stopId)
          : [...current, stopId],
      )
    },
    [setCompletedIds],
  )

  const focusStop = useCallback((stopId: string) => {
    const nextHash = `#stop-${stopId}`
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash)
    }
    setActiveStopId(stopId)
    window.setTimeout(() => {
      document.getElementById(`stop-${stopId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 120)
  }, [])

  const highlightReadingStops = useCallback((stopIds: string[]) => {
    setHighlightedStopIds(stopIds)
    const firstVisibleStop = stopIds.find((stopId) => stops.some((stop) => stop.id === stopId))
    if (firstVisibleStop) {
      setActiveStopId(firstVisibleStop)
    }
  }, [stops])

  useEffect(() => {
    const handleHashChange = () => setHashStopId(readStopHash())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (!hashStopId || !itinerary.some((stop) => stop.id === hashStopId)) {
      return
    }

    if (!stops.some((stop) => stop.id === hashStopId)) {
      if (mode !== 'deep45') {
        setMode('deep45')
      }
      return
    }

    setActiveStopId(hashStopId)
    const scrollToStop = () => {
      document.getElementById(`stop-${hashStopId}`)?.scrollIntoView({
        behavior: 'auto',
        block: 'start',
      })
    }
    const timers = [120, 700, 1600].map((delay) => window.setTimeout(scrollToStop, delay))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [hashStopId, mode, setMode, stops])

  const toggleMode = useCallback(() => {
    setMode(mode === 'deep45' ? 'fast28' : 'deep45')
  }, [mode, setMode])

  return (
    <main>
      <div className="print-meta">打印版本：{printDate}</div>
      <nav className="mobile-toolbar no-print" aria-label="移动端快捷工具栏">
        <button
          type="button"
          className="mobile-tool-button"
          onClick={toggleMode}
          aria-label={`当前模式 ${getModeLabel(mode)}，点击切换模式`}
        >
          {mode === 'deep45' ? '45 天' : '28 天'}
        </button>
        <a className="mobile-tool-button" href="#timeline-search">
          搜索
        </a>
        <span className="mobile-tool-progress">
          {completedVisibleCount}/{stops.length}
        </span>
        <a className="mobile-tool-button" href="#map">
          返回地图
        </a>
      </nav>
      <Hero
        totalKm={totalKm}
        stopCount={stops.length}
        phaseCount={phaseGroups.length}
        mode={mode}
        onModeChange={setMode}
      />

      <div className="status-bar no-print">
        <ProgressBar completed={completedVisibleCount} total={stops.length} />
        <div className="mode-copy">
          <strong>{getModeLabel(mode)}</strong>
          <span>
            {phaseGroups.length} 个阶段 · {stops.length} 个停留点 · 约 {totalKm.toLocaleString()} km
          </span>
        </div>
        <ExportButtons mode={mode} stops={stops} completedIds={completedIds} />
      </div>

      <section className="travel-workbench">
        <MapPanel
          stops={stops}
          mode={mode}
          selectedPhase={selectedPhase}
          markerFilterEnabled={markerFilterEnabled}
          activeStopId={activeStopId}
          highlightedStopIds={highlightedStopIds}
          onPhaseChange={setSelectedPhase}
          onMarkerFilterChange={setMarkerFilterEnabled}
          onFocusStop={focusStop}
        />

        <div className="content-rail">
          <DrivingTable mode={mode} onFocusStop={focusStop} />

          <ItineraryTimeline
            stops={stops}
            mode={mode}
            selectedPhase={selectedPhase}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            completedIds={completedIds}
            highlightedStopIds={highlightedStopIds}
            onToggleComplete={toggleComplete}
            onFocusStop={focusStop}
          />

          <UnderstandingHuLine />
          <RouteReadingGuide />
          <ObservationChecklist />
          <ReadingList selectedPhase={selectedPhase} onHighlightStops={highlightReadingStops} />

          <section className="content-section source-section">
            <div className="section-heading">
              <h2>来源与边界</h2>
              <p>开源静态站优先保留可检查的数据来源，同时明确路线不是官方道路规划。</p>
            </div>
            <div className="source-grid">
              {sourceNotes.map((source) => (
                <article className="source-card" key={source.title}>
                  <h3>{source.title}</h3>
                  <p>{source.body}</p>
                  <a href={source.url} target="_blank" rel="noreferrer">
                    查看来源
                  </a>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <footer className="site-footer">
        <div>
          <strong>开源项目入口</strong>
          <p>路线为研究旅行走廊示意；实际驾驶请以实时导航、天气、交通管制和道路施工信息为准。</p>
        </div>
        <nav aria-label="开源项目链接">
          <a
            href="https://github.com/conanxin/hu-line-roadtrip-handbook"
            target="_blank"
            rel="noreferrer"
          >
            GitHub 仓库
          </a>
          <a
            href="https://github.com/conanxin/hu-line-roadtrip-handbook/releases/tag/v1.0.0"
            target="_blank"
            rel="noreferrer"
          >
            v1.0.0 Release
          </a>
          <a
            href="https://github.com/conanxin/hu-line-roadtrip-handbook/blob/main/docs/SOURCES.md"
            target="_blank"
            rel="noreferrer"
          >
            数据与来源说明
          </a>
          <a
            href="https://github.com/conanxin/hu-line-roadtrip-handbook/issues"
            target="_blank"
            rel="noreferrer"
          >
            反馈与贡献
          </a>
        </nav>
      </footer>
    </main>
  )
}

function readStopHash(): string | null {
  if (typeof window === 'undefined') {
    return null
  }
  const match = window.location.hash.match(/^#stop-([a-z0-9-]+)$/)
  return match?.[1] ?? null
}

export default App
