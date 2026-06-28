import { phaseGroups } from '../data/itinerary'

type PhaseFilterProps = {
  selectedPhase: string
  onChange: (phase: string) => void
  markerFilterEnabled: boolean
  onMarkerFilterChange: (enabled: boolean) => void
}

export function PhaseFilter({
  selectedPhase,
  onChange,
  markerFilterEnabled,
  onMarkerFilterChange,
}: PhaseFilterProps) {
  return (
    <div className="filter-panel no-print">
      <label className="field-label" htmlFor="phase-filter">
        分段筛选
      </label>
      <select
        id="phase-filter"
        value={selectedPhase}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="all">全部阶段</option>
        {phaseGroups.map((phase) => (
          <option key={phase.id} value={phase.id}>
            {phase.title}
          </option>
        ))}
      </select>
      <label className="toggle-row">
        <input
          type="checkbox"
          checked={markerFilterEnabled}
          onChange={(event) => onMarkerFilterChange(event.target.checked)}
        />
        <span>按当前阶段筛选 marker</span>
      </label>
    </div>
  )
}
