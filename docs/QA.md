# QA Checklist

项目没有引入复杂测试体系。v1.0 发布前建议执行以下命令和手动 smoke test。

## 命令

```bash
npm install
npm run build
npm run lint
npm run check:data
npm run dev
```

## v1.0 手动验收清单

- [ ] 首页加载，标题、统计卡和 CTA 正常显示。
- [ ] 地图 attribution 可见，不能被遮挡或隐藏。
- [ ] “胡焕庸线 / 自驾线 / 全部显示”切换正常。
- [ ] marker popup 能打开，图片或 fallback 正常。
- [ ] popup “查看详情”能滚动到对应站点卡。
- [ ] URL hash 直达站点，例如 `#stop-heihe` 能滚动并定位地图。
- [ ] 45 天深度版 / 28 天快线切换正常，快线站点为 18 个。
- [ ] 搜索城市或关键词，例如“成都”“秦岭”“边贸”，结果正确。
- [ ] 阶段筛选和“按当前阶段筛选 marker”正常工作。
- [ ] 分段驾驶表点击或键盘 Enter/Space 能定位到终点城市。
- [ ] 阅读卡点击后能高亮相关站点。
- [ ] checklist 勾选后刷新页面仍然保留。
- [ ] 完成状态标记后刷新页面仍然保留。
- [ ] 导出 JSON 包含当前模式、完成状态、城市列表和旅行操作字段。
- [ ] 打印/保存 PDF 隐藏交互控件，保留标题、路线说明、地图说明框、站点卡、分段驾驶表和阅读清单。
- [ ] 移动端宽度 390px 左右：地图在上、内容在下、compact toolbar 可用、按钮容易点击。
- [ ] 平板宽度 768px 左右：没有横向页面溢出，分段表在容器内处理宽度。
- [ ] 桌面宽度 1440px 左右：左侧地图 sticky，右侧内容滚动。
- [ ] 图片 fallback：临时断开某张远程图或改坏 src 后，不出现破图。
- [ ] `npm run build` 通过。
- [ ] `npm run lint` 通过。
- [ ] `npm run check:data` 通过。

## 发布边界复核

- [ ] 胡焕庸线表述为人口地理观察线，不是行政边界。
- [ ] 自驾路线表述为研究旅行走廊，不是实时导航路线。
- [ ] 距离、时间、路况和补给说明均标注为估算或需实时核验。
- [ ] 图片版权归原作者或来源项目所有，本项目只记录来源信息。

## 发布后线上检查

- [ ] GitHub Pages 首页可访问：<https://conanxin.github.io/hu-line-roadtrip-handbook/>
- [ ] GitHub Pages 子路径资源正常加载，CSS、JS、favicon 和 `og-image.svg` 不 404。
- [ ] og-image 可访问：<https://conanxin.github.io/hu-line-roadtrip-handbook/og-image.svg>
- [ ] 地图瓦片加载，OpenStreetMap attribution 可见。
- [ ] marker popup 可用，点击“查看详情”能滚动到站点卡。
- [ ] README 在线链接正确，指向 Pages、GitHub 仓库和 v1.0.0 Release。
- [ ] Release 链接正确：<https://github.com/conanxin/hu-line-roadtrip-handbook/releases/tag/v1.0.0>
- [ ] hash 直达可用，例如 <https://conanxin.github.io/hu-line-roadtrip-handbook/#stop-chengdu>
- [ ] 移动端可用，compact toolbar 可见，页面无横向溢出。
