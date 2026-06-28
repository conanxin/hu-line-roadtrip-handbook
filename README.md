# 沿胡焕庸线自驾：从黑河到腾冲理解中国

一份开源交互式自驾旅行手册，沿黑河—腾冲方向观察中国人口分布、地理边界、农牧交错、黄土高原、秦岭、四川盆地、横断山与滇西边地。

![项目封面](public/og-image.svg)

技术栈：Vite + React + TypeScript + Leaflet + OpenStreetMap。

## 在线访问

- 在线页面：https://conanxin.github.io/hu-line-roadtrip-handbook/
- GitHub 仓库：https://github.com/conanxin/hu-line-roadtrip-handbook
- v1.0.0 Release：https://github.com/conanxin/hu-line-roadtrip-handbook/releases/tag/v1.0.0

## 快速开始

```bash
npm install
npm run dev
```

构建与检查：

```bash
npm run build
npm run lint
npm run check:data
```

构建产物输出到 `dist/`。

## 核心功能

- 真实可交互地图：OSM 底图、Leaflet 缩放拖动、marker popup、清晰 attribution。
- 胡焕庸线可视化：黑河到腾冲端点虚线表达。
- 自驾主线：按 22 个停留点连接，作为研究旅行走廊示意。
- 两种模式：45 天深度版与 28 天快线。
- 阶段筛选、城市/关键词搜索、卡片点击地图 flyTo。
- 分段驾驶表：道路走廊、估算距离、估算时间、拆分建议、观察重点和难度。
- 每站详情：导航关键词、季节、路况、补给节奏、观察主题、美食、人文、产业人口线索和阅读材料。
- 阅读清单：按类型、阶段、难度筛选，点击阅读卡可高亮相关站点。
- 途中观察 checklist、完成状态、当前模式均保存到 localStorage。
- 导出当前行程 JSON，支持打印/保存 PDF。
- 每个站点有稳定锚点，例如 `#stop-heihe`，可分享具体站点链接。

## 适合谁使用

- 自驾旅行者：规划每日目的地、道路走廊、补给节奏和现场观察问题。
- 地理、历史、人口研究爱好者：把胡焕庸线放进地形、水分、农业、城市和边疆治理中理解。
- 中学/大学地理教学展示：用交互地图和分段卡片讲中国人口地理与区域差异。
- 内容创作者：作为路线脚本、拍摄主题和读书清单的结构化素材。

## 数据与路线说明

核心数据全部放在 `src/data`：

- `itinerary.ts`：站点、坐标、阶段、天数、道路走廊、估算驾驶时间、导航关键词、季节、路况、补给节奏、观察主题、景观、美食、人文、产业人口观察、问题和阅读材料。
- `routeSegments.ts`：分段驾驶表数据；45 天模式显示完整分段，28 天快线显示快线分段。
- `images.ts`：每个站点的远程图片、标题、作者、许可/来源说明、source 链接和 caption。
- `readings.ts`：阅读卡片，包括类别、类型、难度、适合阶段、阅读提示、关键词和关联站点。
- `huLine.geojson`：黑河到腾冲端点连线。
- `route.geojson`：按城市顺序连接的自驾示意走廊，作为 fallback。
- `stops.geojson`：每个停留点的 Point feature。
- `sources.ts`：地图、路线、图片、文本资料和可信度边界说明。

边界说明：

- 胡焕庸线在本项目中以黑河—腾冲端点作可视化表达，不是精确行政边界。
- 本线路不是严格几何压线，也不是官方道路规划；它是围绕黑河—腾冲骨架组织的研究旅行走廊。
- 自驾线路是示意走廊。实际驾驶路线、封路、限行、天气、施工和耗时，应以实时导航和道路管制为准。
- 距离、驾驶时间、路况提醒和补给建议是估算信息，不保证实时有效。
- 图片版权归原作者或来源项目所有，本项目只记录来源、作者和许可/使用说明。
- 阅读清单是学习路径，不代表完整学术综述。

## 如何修改数据

修改城市或路线：

1. 在 `src/data/itinerary.ts` 增删或调整站点。
2. 同步更新 `src/data/stops.geojson` 和 `src/data/route.geojson`。
3. 如果新增站点，给它添加 `imageId`，并在 `src/data/images.ts` 增加图片元数据。
4. 如果改变分段驾驶建议，同步更新 `src/data/routeSegments.ts`。
5. 运行 `npm run check:data` 检查引用和必要字段。

修改图片：

1. 在 `src/data/images.ts` 替换 `src`、`author`、`license` 或 `usageNote`、`source` 和 `caption`。
2. 图片应使用可公开访问的远程图片源，并保留来源和许可说明。
3. 页面已提供 `/og-image.svg` fallback，远程图片加载失败时不会出现破图。

修改阅读清单：

1. 编辑 `src/data/readings.ts`。
2. `phases` 可使用 `全线` 或 `itinerary.ts` 中的阶段组名称。
3. `relatedStops` 使用站点 id，点击阅读卡时会高亮相关站点。

## 部署说明

Vercel / Netlify 根路径部署：

- 推荐直接导入仓库。
- Build command: `npm run build`
- Output directory: `dist`
- 默认 `vite.config.ts` 使用根路径 `/`，不需要额外配置。

GitHub Pages 子路径部署：

- 如果仓库名为 `hu-line-roadtrip-handbook`，并部署到 `https://conanxin.github.io/hu-line-roadtrip-handbook/`，构建时需要设置：

```bash
VITE_BASE_PATH=/hu-line-roadtrip-handbook/ npm run build
```

- 项目提供 `.github/workflows/deploy-pages.yml` 作为可选 GitHub Pages workflow。只有使用 GitHub Pages 时才需要启用它；它会设置 `VITE_BASE_PATH: /hu-line-roadtrip-handbook/`，不会影响 Vercel/Netlify。
- 如果部署到自定义域名或根路径，不要设置 `VITE_BASE_PATH`。

## 地图 attribution

默认底图来自 OpenStreetMap。应用使用 Leaflet 加载 OSM 标准瓦片，并保留清晰 attribution：

`© OpenStreetMap contributors`

不要隐藏或覆盖地图 attribution。

## 贡献方式

欢迎提交 issue 或 PR，尤其是：

- 更稳妥的公开图片来源。
- 更准确的站点说明、路况边界和阅读材料。
- 数据字段补全、typo 修正和无障碍体验改进。

提交前建议运行：

```bash
npm run build
npm run lint
npm run check:data
```

## License

项目代码使用 MIT License。地图、图片和外部资料遵循其各自来源的版权与许可要求，详见 `src/data/images.ts` 与 `docs/SOURCES.md`。
