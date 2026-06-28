# Data Model

## `src/data/itinerary.ts`

每个 `Stop` 表示一个城市或停留区域：

- `id`：稳定标识，用于地图、localStorage、导出 JSON 和锚点。
- `phaseGroup`：五个大阶段之一，用于阶段筛选。
- `phase`：更细的地理/人文段落名称。
- `dayRange`：45 天深度版日期范围。
- `city` / `province`：展示名称。
- `lat` / `lng`：地图坐标。
- `stayDays`：45 天深度版建议停留。
- `fastStayDays`：28 天快线停留；不在快线中的站点可省略。
- `routeFromPrevious`：建议道路走廊。
- `drive`：估算驾驶距离和时间；起点为 `null`。
- `distanceKm`：用于路线统计的估算里程。
- `navigationKeywords`：复制给导航软件的关键词。
- `bestSeason`：推荐旅行季节和季节风险。
- `roadNotes`：道路注意事项，包括山区、冬季、边境、长距离和高速风险。
- `fuelAndRest`：加油、休息、住宿节奏提示。
- `difficulty`：驾驶难度，取值 `easy` / `moderate` / `hard`。
- `recommendedArrival`：建议到达时间。
- `fieldNotes`：旅行者现场记录项。
- `observe`：核心观察主题。
- `whyHuLine`：该站与胡焕庸线的关系。
- `sights`：景观/景点。
- `food`：地方食物。
- `humanities`：人文/历史线索。
- `populationEconomy`：产业、人口、城市化观察。
- `questions`：行前和现场思考问题。
- `readings`：该站适合阅读的材料。
- `imageId`：关联 `src/data/images.ts`。
- `optionalDetour`：是否在地图和卡片中标记为可选绕行。

实现上，基础站点数组与 `practicalStopInfo` 在同一文件内合并导出为 `itinerary`，这样可以保持原始路线清晰，同时保证页面使用的 `Stop` 字段完整。

## `src/data/routeSegments.ts`

`RouteSegment` 用于分段驾驶表：

- `fromId` / `toId`：起终点站点 id。
- `from` / `to`：起终点展示名称。
- `corridor`：建议道路走廊。
- `distance`：估算距离。
- `driveTime`：估算驾驶时间。
- `splitAdvice`：建议拆分方式。
- `focus`：本段观察重点。
- `difficulty`：驾驶难度。

45 天模式使用完整站点顺序。28 天快线使用 `fastRouteStopIds`，并通过 `segmentOverrides` 为跨越多个深度站点的快线段补充说明。

## `src/data/readings.ts`

阅读卡字段：

- `category`：五类阅读之一。
- `type`：论文、书、地图集、杂志专题、延伸阅读。
- `difficulty`：入门、进阶、学术。
- `readWhen`：适合在哪一段读。
- `quoteIdea`：一句阅读提示，不放长原文引用。
- `relatedStops`：关联站点 id，点击阅读卡时高亮相关站点。

## `src/data/images.ts`

每张图片必须包含：

- `id`：图片标识，与站点 `imageId` 对应。
- `title`：图片标题，用作 `alt` 和 caption 标题。
- `src`：远程图片地址。
- `author`：作者或来源项目说明。
- `license` 或 `usageNote`：许可或使用说明。
- `source`：图片来源页面。
- `caption`：说明图片与胡焕庸线理解的关系，而不只是描述景点。

远程图片加载失败时，页面使用 `fallbackImage` 指向的 `/og-image.svg`。

## `src/data/sources.ts`

`sourceNotes` 用于页面“来源与边界”区，字段为：

- `title`
- `body`
- `url`

它应覆盖地图、胡焕庸线表达、自驾路线、图片来源、文本资料和可信度不确定性。

## 快线模式

`fastRouteStopIds` 控制 28 天快线显示哪些站点。不要删除完整数据，只过滤显示。

## URL 锚点

每个站点卡片使用 `#stop-{id}` 作为稳定锚点，例如 `#stop-heihe`。分享该链接时，应用会滚动到对应站点并让地图定位。

## GeoJSON

- `huLine.geojson`：胡焕庸线端点示意。
- `route.geojson`：自驾走廊示意 fallback；当前是按城市点位连线，不是道路级 geometry。
- `stops.geojson`：停留点 marker 数据。

修改 `itinerary.ts` 的坐标或顺序后，应同步更新 GeoJSON。

## 数据校验

运行：

```bash
npm run check:data
```

脚本会检查：

- stop id 唯一且快线 id 存在。
- 所有站点都有 `whyHuLine`、`roadNotes`、图片引用和必要数组字段。
- route segment 的 `fromId` / `toId` 均存在，且包含距离、时间、难度和观察重点。
- reading 的 `relatedStops` 与 `phases` 均引用有效数据。
- 图片包含 `title`、`src`、`source`、`caption`，并至少包含 `license` 或 `usageNote`。
