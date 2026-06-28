import { useMemo, useState } from 'react'
import { readingCategories, readings, type ReadingDifficulty, type ReadingType } from '../data/readings'

type ReadingListProps = {
  selectedPhase: string
  onHighlightStops: (stopIds: string[]) => void
}

const readingTypes: Array<'all' | ReadingType> = ['all', '论文', '书', '地图集', '杂志专题', '延伸阅读']
const difficulties: Array<'all' | ReadingDifficulty> = ['all', '入门', '进阶', '学术']

export function ReadingList({ selectedPhase, onHighlightStops }: ReadingListProps) {
  const [typeFilter, setTypeFilter] = useState<'all' | ReadingType>('all')
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | ReadingDifficulty>('all')

  const visibleReadings = useMemo(
    () =>
      readings.filter((reading) => {
        const matchesPhase =
          selectedPhase === 'all' ||
          reading.phases.includes('全线') ||
          reading.phases.includes(selectedPhase)
        const matchesType = typeFilter === 'all' || reading.type === typeFilter
        const matchesDifficulty =
          difficultyFilter === 'all' || reading.difficulty === difficultyFilter
        return matchesPhase && matchesType && matchesDifficulty
      }),
    [difficultyFilter, selectedPhase, typeFilter],
  )

  return (
    <section id="readings" className="content-section">
      <div className="section-heading">
        <h2>阅读清单</h2>
        <p>按类型、阶段和难度筛选。点击阅读卡会高亮相关停留点。</p>
      </div>
      <div className="reading-filters no-print">
        <label>
          <span>类型</span>
          <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value as typeof typeFilter)}>
            {readingTypes.map((type) => (
              <option value={type} key={type}>
                {type === 'all' ? '全部类型' : type}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>难度</span>
          <select
            value={difficultyFilter}
            onChange={(event) => setDifficultyFilter(event.target.value as typeof difficultyFilter)}
          >
            {difficulties.map((difficulty) => (
              <option value={difficulty} key={difficulty}>
                {difficulty === 'all' ? '全部难度' : difficulty}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="reading-category-stack">
        {readingCategories.map((category) => {
          const categoryReadings = visibleReadings.filter((reading) => reading.category === category)
          if (categoryReadings.length === 0) {
            return null
          }

          return (
            <section className="reading-category" key={category}>
              <h3>{category}</h3>
              <div className="reading-grid">
                {categoryReadings.map((reading) => (
                  <button
                    type="button"
                    className="reading-card"
                    key={reading.id}
                    onClick={() => onHighlightStops(reading.relatedStops)}
                  >
                    <div className="card-kicker">
                      <span>{reading.type}</span>
                      <span>{reading.difficulty}</span>
                      <span>{reading.readWhen}</span>
                    </div>
                    <h4>{reading.title}</h4>
                    <p className="muted">{reading.author}</p>
                    <p>{reading.why}</p>
                    <p className="reading-tip">{reading.quoteIdea}</p>
                    <div className="chip-row">
                      {reading.keywords.map((keyword) => (
                        <span className="chip" key={keyword}>
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}
