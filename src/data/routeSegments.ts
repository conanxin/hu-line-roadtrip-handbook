import { fastRouteStopIds, itinerary, type DrivingDifficulty, type RouteMode } from './itinerary'

export type RouteSegment = {
  id: string
  fromId: string
  toId: string
  from: string
  to: string
  corridor: string
  distance: string
  driveTime: string
  splitAdvice: string
  focus: string[]
  difficulty: DrivingDifficulty
}

type SegmentOverride = Partial<
  Pick<RouteSegment, 'corridor' | 'distance' | 'driveTime' | 'splitAdvice' | 'focus' | 'difficulty'>
>

const segmentOverrides: Record<string, SegmentOverride> = {
  'heihe->wudalianchi': {
    splitAdvice: '建议作为第一段完整驾驶日，上午出发，下午到五大连池。',
    focus: ['边境城市离开后的林地和农田', '寒地道路服务点间距', '火山地貌入口'],
  },
  'qiqihar->ulanhot': {
    splitAdvice: '距离较长，午间必须休息；不熟悉草原边缘道路时不要夜驶。',
    focus: ['东北平原到草原边缘', '村庄密度下降', '旗县城镇服务半径'],
  },
  'ulanhot->tongliao': {
    splitAdvice: '单日可完成，但应把服务区和旗县城镇作为固定休息点。',
    focus: ['科尔沁沙地', '农牧交错', '草原地区城市间距'],
  },
  'tongliao->chifeng': {
    splitAdvice: '单日可完成；若绕行克什克腾旗，另加 1 天。',
    focus: ['草原南缘', '燕山山地', '红山文化与生态边界'],
  },
  'chengde->datong-zhangjiakou': {
    splitAdvice: '强烈建议拆成承德→张家口、张家口→大同两段。',
    focus: ['长城内外', '晋北高原', '能源和边塞城市'],
    difficulty: 'moderate',
  },
  'taiyuan->lvliang-linfen': {
    splitAdvice: '建议拆成吕梁或临汾过夜；壶口瀑布绕行不要压缩到夜间。',
    focus: ['汾河谷地', '黄土沟壑', '水土保持'],
    difficulty: 'hard',
  },
  'lvliang-linfen->yanan': {
    splitAdvice: '黄土高原沟壑区当天完成即可，雨季预留机动时间。',
    focus: ['黄土高原核心区', '退耕还林', '革命历史空间'],
  },
  'hanzhong->guangyuan': {
    splitAdvice: '短而关键，建议留足剑门关步行和古蜀道观察时间。',
    focus: ['秦岭南麓', '蜀道入口', '山地门户'],
  },
  'yaan->xichang': {
    splitAdvice: '全线关键驾驶日之一；早出发、固定服务区休息、傍晚前到。',
    focus: ['雅西高速桥隧', '高山峡谷', '安宁河谷聚落'],
    difficulty: 'hard',
  },
  'panzhihua->lijiang': {
    splitAdvice: '山地和峡谷转换明显，雨季要看地灾预警。',
    focus: ['金沙江峡谷', '横断山地形', '高原古城入口'],
    difficulty: 'hard',
  },
  'baoshan->tengchong': {
    splitAdvice: '距离不长但属于山地边地通道，适合作为终点前的轻驾驶日。',
    focus: ['保腾山地通道', '火山热海', '滇西边地社会'],
  },
  'qiqihar->tongliao': {
    corridor: '齐齐哈尔 → 乌兰浩特/科右前旗 → 通辽，建议沿 G111 / G45 走廊分段推进',
    distance: '约 760–900 km',
    driveTime: '约 11.5–14.5 小时',
    splitAdvice: '28 天快线仍建议在乌兰浩特或沿途旗县休息，不建议硬压成一天。',
    focus: ['东北平原转入内蒙古东部', '草原边缘', '科尔沁农牧交错'],
    difficulty: 'hard',
  },
  'taiyuan->yanan': {
    corridor: '太原 → 吕梁/临汾/壶口方向 → 延安，建议结合高速和黄土地貌观察点',
    distance: '约 600–780 km',
    driveTime: '约 9–13 小时',
    splitAdvice: '28 天快线建议拆成两天，临汾或壶口周边作为中停。',
    focus: ['汾河谷地', '黄土沟壑', '陕北生态治理'],
    difficulty: 'hard',
  },
  'hanzhong->chengdu': {
    corridor: '汉中 → 广元/剑阁 → 成都，建议走 G5 京昆高速并保留剑门关短停',
    distance: '约 460–570 km',
    driveTime: '约 7–9.5 小时',
    splitAdvice: '快线可当天到成都，但更稳妥是在广元/剑阁短停或过夜。',
    focus: ['秦岭南麓', '蜀道山地门户', '四川盆地入口'],
    difficulty: 'moderate',
  },
  'panzhihua->dali': {
    corridor: '攀枝花 → 丽江方向 → 大理，建议按实时导航确认蓉丽/华丽/大丽通道',
    distance: '约 430–540 km',
    driveTime: '约 8–11 小时',
    splitAdvice: '28 天快线建议丽江或鹤庆方向中停，不建议夜间连续翻山到大理。',
    focus: ['金沙江峡谷', '横断山高原转换', '滇西湖盆入口'],
    difficulty: 'hard',
  },
}

export function getRouteSegmentsByMode(mode: RouteMode): RouteSegment[] {
  const stopIds = mode === 'deep45' ? itinerary.map((stop) => stop.id) : fastRouteStopIds
  return stopIds.slice(1).map((toId, index) => {
    const fromId = stopIds[index]
    const fromStop = itinerary.find((stop) => stop.id === fromId)
    const toStop = itinerary.find((stop) => stop.id === toId)
    if (!fromStop || !toStop) {
      throw new Error(`Missing route segment stop: ${fromId} -> ${toId}`)
    }

    const key = `${fromId}->${toId}`
    const override = segmentOverrides[key] ?? {}
    return {
      id: key,
      fromId,
      toId,
      from: fromStop.city,
      to: toStop.city,
      corridor: override.corridor ?? toStop.routeFromPrevious,
      distance: override.distance ?? distanceFromDrive(toStop.drive, toStop.distanceKm),
      driveTime: override.driveTime ?? timeFromDrive(toStop.drive),
      splitAdvice: override.splitAdvice ?? defaultSplitAdvice(toStop.difficulty),
      focus: override.focus ?? toStop.observe.slice(0, 3),
      difficulty: override.difficulty ?? toStop.difficulty,
    }
  })
}

function distanceFromDrive(drive: string | null, distanceKm: number | null): string {
  if (!drive) {
    return '起点'
  }
  const match = drive.match(/约\s*([^/，,]+km)/)
  return match?.[1] ?? (distanceKm ? `约 ${distanceKm} km` : '估算距离待核验')
}

function timeFromDrive(drive: string | null): string {
  if (!drive) {
    return '起点'
  }
  const match = drive.match(/\/\s*([^，,]+)/)
  return match?.[1]?.trim() ?? '估算时间待核验'
}

function defaultSplitAdvice(difficulty: DrivingDifficulty): string {
  if (difficulty === 'hard') {
    return '建议早出发，预留机动时间，避免夜间完成山地或长距离路段。'
  }
  if (difficulty === 'moderate') {
    return '单日可完成，但应安排午间休息和傍晚前到达。'
  }
  return '单日轻松完成，可把更多时间留给现场观察。'
}
