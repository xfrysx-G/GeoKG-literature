# GeoKG Resource Atlas

解压后可直接打开本目录的 `index.html` 预览，页面使用本地静态文件，无需安装依赖。

如果要更新 GitHub Pages，请让 `GeoKG-literature` 仓库的 `representative-geokg/` 与本目录内容一致。
若旧版已经发布，按 `figure-rights.csv` 的 `previousAsset` 列移除旧原图文件，仅覆盖同名文件会留下旧图。

资源画像分为概况与覆盖范围、指标与对比参考、知识结构、获取与引用。`catalogue.csv` 为结构化画像，
`measurements.csv` 按单项测量记录数值、限定符、口径、版本和出处。比较时请同时核对指标名称和适用口径。
整图快照、组件、研究样本、覆盖参考和模型规范分别标注。未报告的单项指标不生成空行。

图示区分 Schema、具体实例图、概念图和原文 Schema 表。具备可核实的 Schema 时优先展示，
其余条目只有原文含具体实例时才展示 Graph Abstract。原图许可与底层数据许可分别记录。
确认 CC BY 4.0 的原图随包分发，附原文和许可链接。其余原图通过出处链接提供。
`figure-rights.csv` 列出逐图核查结果。点击图示可打开全尺寸查看器。
