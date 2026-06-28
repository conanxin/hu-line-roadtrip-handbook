import type { RouteMode } from '../data/itinerary'

type HeroProps = {
  totalKm: number
  stopCount: number
  phaseCount: number
  mode: RouteMode
  onModeChange: (mode: RouteMode) => void
}

export function Hero({ totalKm, stopCount, phaseCount, mode, onModeChange }: HeroProps) {
  return (
    <header className="hero-shell">
      <nav className="top-nav no-print" aria-label="页面导航">
        <a href="#map">地图</a>
        <a href="#timeline">行程</a>
        <a href="#framework">理解框架</a>
        <a href="#readings">阅读</a>
      </nav>
      <section className="hero">
        <div className="hero-copy">
          <h1>沿胡焕庸线自驾：从黑河到腾冲理解中国</h1>
          <p>
            一条斜穿中国的线：森林、草原、农田、黄土高原、秦岭、四川盆地、横断山与边地社会。
          </p>
          <div className="hero-actions no-print" aria-label="快速操作">
            <a className="button primary" href="#map">
              查看交互地图
            </a>
            <button
              type="button"
              className={mode === 'deep45' ? 'button active' : 'button'}
              aria-pressed={mode === 'deep45'}
              onClick={() => onModeChange('deep45')}
            >
              展开 45 天深度行程
            </button>
            <button
              type="button"
              className={mode === 'fast28' ? 'button active' : 'button'}
              aria-pressed={mode === 'fast28'}
              onClick={() => onModeChange('fast28')}
            >
              只看 28 天快线
            </button>
          </div>
        </div>
        <div className="hero-stats" aria-label="路线统计">
          <div>
            <strong>{totalKm.toLocaleString()} km</strong>
            <span>估算主线里程</span>
          </div>
          <div>
            <strong>{mode === 'deep45' ? 45 : 28} 天</strong>
            <span>建议时间</span>
          </div>
          <div>
            <strong>{stopCount}</strong>
            <span>核心城市/停留点</span>
          </div>
          <div>
            <strong>{phaseCount}</strong>
            <span>地理单元</span>
          </div>
        </div>
      </section>
      <section className="intro-grid" aria-label="核心说明">
        <p>
          胡焕庸线不是一条公路，而是一条理解中国人口分布、自然地理、生态承载力、历史通道、城市化和边疆治理的观察线。
        </p>
        <p>
          本线路以“黑河—腾冲”为骨架，尽量沿线附近城市和地理单元行驶；不追求几何意义上完全压线，而追求理解这条线两侧差异。
        </p>
        <p>
          页面帮助旅行者每天知道：去哪、怎么走、看什么、吃什么，以及为什么这里与胡焕庸线有关。
        </p>
      </section>
    </header>
  )
}
