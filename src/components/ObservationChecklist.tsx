import { useLocalStorageState } from '../utils/storage'

const checklistGroups = [
  {
    title: '地貌',
    items: ['森林', '火山地貌', '草原', '黄土沟壑', '秦岭', '盆地', '横断山'],
  },
  {
    title: '生计',
    items: ['农垦', '畜牧', '旱作农业', '灌溉农业', '城市服务业', '边贸'],
  },
  {
    title: '聚落',
    items: ['村庄密度', '县城规模', '道路等级', '夜间灯光感受'],
  },
  {
    title: '食物',
    items: ['东北菜', '蒙餐', '晋陕面食', '川菜', '彝族风味', '滇西饮食'],
  },
  {
    title: '人文',
    items: ['关隘', '长城', '革命历史', '移民', '茶马古道', '多民族社区'],
  },
  {
    title: '思考',
    items: ['为什么这里人多/人少？', '为什么城市在这里？', '为什么道路这样走？'],
  },
]

export function ObservationChecklist() {
  const [checked, setChecked] = useLocalStorageState<Record<string, boolean>>(
    'huLineChecklist',
    {},
  )

  const toggleItem = (id: string) => {
    setChecked((current) => ({ ...current, [id]: !current[id] }))
  }

  return (
    <section className="content-section">
      <div className="section-heading">
        <h2>途中观察清单</h2>
        <p>把“看风景”转成可记录的问题：地貌、生计、聚落、食物、人文和反思。</p>
      </div>
      <div className="checklist-grid">
        {checklistGroups.map((group) => (
          <article className="checklist-card" key={group.title}>
            <h3>{group.title}</h3>
            {group.items.map((item) => {
              const id = `${group.title}-${item}`
              return (
                <label className="check-row" key={id}>
                  <input
                    type="checkbox"
                    checked={Boolean(checked[id])}
                    onChange={() => toggleItem(id)}
                  />
                  <span>{item}</span>
                </label>
              )
            })}
          </article>
        ))}
      </div>
    </section>
  )
}
