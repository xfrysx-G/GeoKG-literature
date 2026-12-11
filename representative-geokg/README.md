# GeoKG Resource Atlas

解压后可直接打开本目录的 `index.html` 预览，页面使用本地静态文件，无需安装依赖。

## 前六个图谱的结构化对比试点

前六个图谱各自的 `View profile` 详情页已改用同一组十个字段：研究对象、
知识组织方式、Schema 主干、核心类、核心关系、空间表达、时间表达、规模、
获取方式、主要依据。页面布局和原有目录结构保持不变。

三元组统一为三行结构：语义链接（实体→实体）、属性/值（实体→字面量或属性）、
空间锚定（实体→几何或空间资源）。每个图谱使用本字段对应的原文三元组，
因此既能逐行比较，又不会抹去各图谱自身的谓词。

Schema 区仅展示原文图，不再展示重绘图，并逐图标注 `Fig.` / `Figure` 编号、
原文出处和再用条件。`The World Avatar` 使用 Fig. 8，`DDE` 使用 Fig. 10，
`KnowWhereGraph` 使用 Fig. 2，`Geoconnex` 使用 Figure 1，`ODIS` 使用
WMO WIS2 Guide 的 Figure 4，`Km4City / Snap4City` 使用 Fig. 2。
其中 ODIS 原指南没有独立的 ontology-schema 图，页面已明确标注采用官方
元数据互操作图作为原文结构依据。

如果要更新 GitHub Pages，请让 `GeoKG-literature` 仓库的 `representative-geokg/` 与本目录内容一致。
若旧版已经发布，按 `figure-rights.csv` 的 `previousAsset` 列移除旧原图文件，仅覆盖同名文件会留下旧图。

资源画像分为概况与覆盖范围、指标与对比参考、知识结构、获取与引用。`catalogue.csv` 为结构化画像，
`measurements.csv` 按单项测量记录数值、限定符、口径、版本和出处。比较时请同时核对指标名称和适用口径。
整图快照、组件、研究样本、覆盖参考和模型规范分别标注。未报告的单项指标不生成空行。

图示区分 Schema、具体实例图、概念图和原文 Schema 表。具备可核实的 Schema 时优先展示，
其余条目只有原文含具体实例时才展示 Graph Abstract。原图许可与底层数据许可分别记录。
确认 CC BY 4.0 的原图随包分发，附原文和许可链接。其余原图通过出处链接提供。
`figure-rights.csv` 列出逐图核查结果。点击图示可打开全尺寸查看器。
