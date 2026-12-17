# Layout and visual roles · 布局与视觉层级

## Read the shell · 先看框架

Trace the path from the active menu and breadcrumb to the page title, scope, content and next step. A global app switcher changes application context. A page filter changes a result set. Give these different positions and names. Preserve the shell when switching views. Keep deep links stable.

从当前菜单和面包屑顺着看页面标题、数据范围、主要内容和下一步操作。应用切换影响整个工作区，页面筛选只影响结果，两者位置和名称应明确区分。切换视图时保留框架，深链接保持稳定。

| Job · 任务 | First screen · 首屏 | Next layer · 下一层 |
| --- | --- | --- |
| Monitor · 监控 | Time window, outstanding work, largest change · 时段、待办、主要变化 | Drill into the filtered records behind a number · 从指标进入对应明细 |
| Operate · 批量处理 | Filters, count, rows and priority action · 筛选、数量、列表和主操作 | Open a record and return to the same context · 查看记录后回到原位置 |
| Configure · 配置 | Scope, active object, settings · 范围、当前对象、设置内容 | Preview impact and save explicitly · 预览影响并明确保存 |
| Compare · 比较 | Stable columns, aligned measures, unit and period · 稳定列、对齐数值、单位与周期 | Show exceptions and related evidence · 查看异常与依据 |

## Establish a rhythm · 确定尺度

Inspect two adjacent pages at the same zoom. Record shell inset, row height, label and title sizes, control height, radius, divider color and focus style. When the host has no scale, start with a 4 px rhythm, 8 px between related controls, 16 px for a panel inset, 20–24 px between sections, 14 px body text, 16 px section titles and 20 px page title. These are adjustable starting points for desktop. Use the actual font and longest supported text to set line height.

同缩放对照两个邻页，记录外边距、行高、标签与标题字号、控件高度、圆角、分隔色和焦点样式。项目尚无规范时，桌面可从 4 像素节奏起步，控件间隔 8，面板内边距 16，分区间距 20–24，正文 14，分区标题 16，页标题 20。根据实际字体和最长文案调整行高。

- Group adjacent tasks in one surface. Keep headers compact. Use a section title only when it helps distinguish sections. Avoid putting an additional card around every field.
- Use canvas, surface, line, text, secondary text, accent, focus and semantic status roles. Verify each role in light and dark themes. In border mode use a fine edge. In shadow mode use one restrained elevation step for the same boundary.
- Pair status color with text or a symbol. Keep hover, selection and keyboard focus distinct even when they coincide. Reserve filled accent for the main action.
- A chart needs an answerable question, units, time span and a text equivalent. Show stale or missing data explicitly. A failed request must never render as zero.
- At a compact width collapse navigation before hiding essential values. Let actions wrap in reading order. Check at 200% zoom. Keep a single intentional horizontal scroller inside a genuinely wide table.

- 相邻操作放在同一表面。页头紧凑，仅在需要区分区域时增加分区标题。避免每个字段都套一层卡片。
- 使用画布、表面、线条、正文、辅助文字、主色、焦点和状态语义变量。分别检验明暗主题。边框模式用细边界，阴影模式用克制的层次表达同一边界。
- 状态颜色配合文字或符号。悬停、选中和键盘焦点重叠时仍可分辨。把实心主色留给主操作。
- 图表说明要回答的问题、单位、周期与文字摘要。标出过期和缺失数据，读取失败不能显示为零。
- 窄屏优先收起导航，保留关键信息。操作按阅读顺序换行，验证 200% 页面缩放。确实需要宽度的表格只在表内横向滚动。
