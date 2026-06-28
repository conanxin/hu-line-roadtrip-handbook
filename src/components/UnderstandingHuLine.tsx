const frameworkCards = [
  {
    title: '地形',
    body: '山地、高原、盆地和平原决定了可耕地、交通通道和聚落位置。沿线越往西南，人口越依赖河谷、湖盆和少数可通行走廊。',
  },
  {
    title: '水与降水',
    body: '东南季风、湿润区、半干旱区和高山峡谷共同塑造农业边界。水不只是自然条件，也是城市和粮食系统的基础设施。',
  },
  {
    title: '土地与粮食',
    body: '黑土、华北平原、黄土高原、四川盆地和滇西湖盆的差异，解释了为什么有些地方人口能密集累积，有些地方更适合低密度生产。',
  },
  {
    title: '人口与城市',
    body: '人口密度、县城规模、交通走廊和夜间灯光并不随机。城市常出现在河谷、盆地边缘、关口、口岸和产业资源节点。',
  },
  {
    title: '边疆与民族',
    body: '草原、山地和边地社会不是外围注脚，而是理解中国空间整合的重要部分。沿线能连续看到多民族交往和边疆治理的历史层次。',
  },
  {
    title: '现代变化',
    body: '高铁、高速、能源开发、生态治理、迁移和城市群正在改变可达性，但自然承载力和历史通道仍然深刻影响人口分布。',
  },
]

export function UnderstandingHuLine() {
  return (
    <section id="framework" className="content-section">
      <div className="section-heading">
        <h2>为什么这条线能解释中国？</h2>
        <p>把胡焕庸线当作观察框架，而不是把它误读成一条可精确踩线的道路。</p>
      </div>
      <div className="framework-grid">
        {frameworkCards.map((card) => (
          <article className="framework-card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
