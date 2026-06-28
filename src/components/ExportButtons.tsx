import type { RouteMode, Stop } from '../data/itinerary'
import { getComputedDayRange, getStopStayDays } from '../data/itinerary'
import { downloadJson } from '../utils/download'

type ExportButtonsProps = {
  mode: RouteMode
  stops: Stop[]
  completedIds: string[]
}

export function ExportButtons({ mode, stops, completedIds }: ExportButtonsProps) {
  const exportItinerary = () => {
    downloadJson(`hu-line-itinerary-${mode}.json`, {
      mode,
      exportedAt: new Date().toISOString(),
      completedIds,
      stops: stops.map((stop) => ({
        id: stop.id,
        city: stop.city,
        province: stop.province,
        phaseGroup: stop.phaseGroup,
        dayRange: getComputedDayRange(stops, stop.id, mode),
        stayDays: getStopStayDays(stop, mode),
        routeFromPrevious: stop.routeFromPrevious,
        drive: stop.drive,
        navigationKeywords: stop.navigationKeywords,
        bestSeason: stop.bestSeason,
        roadNotes: stop.roadNotes,
        fuelAndRest: stop.fuelAndRest,
        difficulty: stop.difficulty,
        recommendedArrival: stop.recommendedArrival,
        fieldNotes: stop.fieldNotes,
        observe: stop.observe,
        whyHuLine: stop.whyHuLine,
        completed: completedIds.includes(stop.id),
      })),
    })
  }

  return (
    <div className="export-actions no-print">
      <button type="button" className="button" onClick={exportItinerary}>
        导出行程 JSON
      </button>
      <button type="button" className="button" onClick={() => window.print()}>
        打印/保存 PDF
      </button>
    </div>
  )
}
