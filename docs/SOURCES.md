# Sources

## 地图来源

- OpenStreetMap 标准瓦片：<https://www.openstreetmap.org/>
- OpenStreetMap 版权与 attribution：<https://www.openstreetmap.org/copyright>
- Leaflet：<https://leafletjs.com/>

应用必须保留地图 attribution，不隐藏、不遮挡。

## 路线来源

- `src/data/huLine.geojson` 使用黑河 `[127.528, 50.245]` 与腾冲 `[98.490, 25.020]` 两端点作胡焕庸线可视化表达。
- `src/data/route.geojson` 按 `src/data/itinerary.ts` 中的城市顺序连接坐标，属于旅行研究示意走廊，不是道路级 geometry。
- `src/data/routeSegments.ts` 保存分段驾驶说明，作为实际旅行操作层的路线文本。
- 未调用商业地图 API，也不需要商业地图 key。
- 未强行在线请求 OSRM 或其他路线服务。实际驾驶路线、封路、限行、天气和耗时，应以实时导航和道路管制为准。

## 图片来源

站点图片元数据保存在 `src/data/images.ts`。每张图片必须包含：

- `title`
- `src`
- `author`
- `license` 或 `usageNote`
- `source`
- `caption`

图片主要来自 Wikimedia Commons 或 Wikipedia 页面引用的 Wikimedia 自由媒体。具体作者、许可和 source 链接以 `src/data/images.ts` 为准。图片版权归原作者或来源项目所有，本项目只记录来源信息。远程图片加载失败时，页面使用 `/og-image.svg` 作为本地 SVG fallback。

## 文本与学术参考

阅读清单和解释框架参考以下公开知识脉络整理：

- 胡焕庸：《中国人口之分布》
- 费孝通：《乡土中国》
- 费孝通：《中华民族多元一体格局》
- 史念海：中国历史地理相关作品
- 谭其骧主编：中国历史地图集相关材料
- 侯仁之：中国地理与城市历史地理相关作品
- Owen Lattimore 与中国边疆/内亚研究相关作品
- 中国国家地理关于胡焕庸线、黑河、腾冲、横断山、秦岭、黄土高原、四川盆地等专题
- 东北农垦、黄土高原治理、秦岭地理、茶马古道、西南民族走廊、滇西抗战和滇缅公路相关公开资料

## 可信度与不确定性

- 胡焕庸线在页面中以黑河—腾冲端点作可视化表达，是人口地理观察线，不是精确行政边界。
- 自驾路线是研究旅行走廊，实际驾驶以实时导航、天气、交通管制、道路施工为准。
- 距离和时间是估算值，不能替代实时导航或道路管理信息。
- 图片来自公开来源并逐项标注 `source`、`license` 或 `usageNote`。
- 阅读清单是学习路径，不代表完整学术综述。
- 人口、交通、产业、景区开放和边境管理等信息会随时间变化，页面重点是提供观察框架。
- 食物、景点和阅读材料用于研究型旅行组织，不代表商业推荐。

## 使用边界

本项目是研究型旅行手册，不替代交通安全、天气预警、景区开放、边境管理、道路管制或住宿餐饮的实时核验。
