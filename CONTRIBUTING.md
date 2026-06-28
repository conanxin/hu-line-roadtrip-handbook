# Contributing

欢迎提交路线、资料、图片来源、地理说明和交互改进。

## 本地开发

```bash
npm install
npm run dev
```

提交前建议运行：

```bash
npm run build
npm run lint
```

## 数据贡献规则

- 城市和路线修改优先改 `src/data/itinerary.ts`。
- 坐标变更需要同步 `src/data/stops.geojson` 和 `src/data/route.geojson`。
- 图片必须在 `src/data/images.ts` 中保留 `title`、`src`、`author`、`license`、`source` 和 `caption`。
- 不要提交没有来源说明的图片。
- 不要把 AI 生成图当作真实地理、城市或景点照片。
- 驾驶距离和时间请标注为估算，并保留“实际以导航为准”的边界。

## 内容原则

- 优先解释“为什么这里与胡焕庸线有关”，避免空泛旅游文案。
- 每站应覆盖道路走廊、地貌/生态、人口/产业、地方食物、人文历史和可记录问题。
- 对边疆、民族、宗教和地方社会的表述保持准确、克制、可核查。

## Pull Request

PR 描述建议包含：

- 修改了哪些站点或模块。
- 新增资料和图片的来源。
- 是否更新 GeoJSON。
- 是否通过 `npm run build`。
