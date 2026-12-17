# The Art workspace · Art 工作台的视觉做法

Use the visual hierarchy below when the request names the Art style. Preserve the receiving product's brand, language, icon family and accessibility settings. Treat the measured values as a calibration sample. A desktop work surface needs enough contrast for sustained reading and dense input.

用户指定 Art 风格时，按下面的层级组织页面，保留接入项目的品牌、语言、图标和辅助功能设置。实测值用于校准。桌面工作区应让人能持续阅读和密集录入。

## Build from the frame inward · 从框架到内容

| Layer · 层级 | Apply · 做法 |
| --- | --- |
| Navigation · 导航 | Keep the app rail separate from page tabs. At compact widths use named icon controls with tooltips. A thin accent line locates the active tab. Global search and theme controls stay in the header. 应用侧栏与页签分开，收窄后保留有名称和提示的图标。当前页签用主色短线定位。搜索与主题操作留在顶栏。 |
| Identity · 页头 | Use one small brand-colored icon tile, one title, a short scope sentence and a right-aligned action group. A small English eyebrow is optional if the product uses one. When space runs out, move the group as a unit. 主色小图标配页面名、一句范围说明，右侧集中操作。项目惯用英文小标题时沿用。宽度不足让操作组整体换行。 |
| Summary · 概览 | Attach comparable measures to the bottom of the header. Divide equal cells with hairlines. Give each a small tonal icon, a muted label, a prominent number and one qualifying line. Omit the strip if it would repeat the list. 可比较的指标贴在页头下方，细线等分，小面积浅色图标、次级标签、突出数字和一行口径说明。与列表重复时省去。 |
| Search · 查询 | Align labels with control centers. Let long fields span available width. Align Reset and Query at the trailing edge of the last line. Use a solid primary fill for Query and a quieter surface for Reset. 标签与控件中心对齐，长条件占可用宽度。重置与查询靠末行右端，实心主色突出查询。 |
| Directory · 目录 | In each card place icon and identity at the top left, status at the opposite corner, explanatory text below, related channel states in a single recessed strip and contextual actions on the last line. 卡片左上放图标与名称，对角放状态，说明紧跟标题。多端状态共用一条浅底区域，末行对齐范围与操作。 |
| Comparison · 表格 | Keep the same heading, metrics and filters. Replace the card grid with a table. Align status by column. Freeze trailing actions only if users would otherwise have to scroll to reach them. 沿用同一页头、概览和条件。卡片区切成表格，状态按列对齐，横向滚动确有需要时固定操作列。 |
| Editor · 编辑 | Preserve the dimmed source row behind a solid drawer. Identify the object under the title. Pair short fields, let notes span two columns, keep a visible footer and scroll the form body. 实底抽屉后保留压暗的原位置。标题下标出当前对象，短字段成对、说明通栏，底部操作常驻，表单主体滚动。 |

## Glass and solid surfaces · 玻璃与实底

The deployed Pro application directory, observed in the light theme at 916 × 808 CSS px, used a 94% white header with saturate(1.4) blur(16px). The panel grid had two columns, filters used two lines and the action group stayed on the right. In the separate Silver Mist skin the header mixes 92% neutral chrome with transparency and uses 8px blur. A floating action bar may use 12px blur. Embedded action bars have no need for another filter.

在 916 × 808 CSS 像素的线上应用管理浅色页面，顶栏实测为 94% 白色底，背景饱和度 1.4、模糊 16px。应用卡片两列，查询条件分两行，操作组靠右。另一个可选的银雾外观使用 92% 中性色顶栏和 8px 模糊。悬浮操作栏可用 12px 模糊，嵌入式操作栏省去滤镜。

1. Start opaque. Use translucency only on a persistent layer with moving content behind it. Add one quiet lower edge. Do not stack filters on its buttons.
2. Keep input wells, tables, sticky columns, date pickers, dropdowns and dialog bodies opaque. Nothing under a menu should be readable through its text.
3. Test with actual rows passing underneath. For increased contrast, forced colors, reduced transparency, unsupported blur or a performance problem, restore a solid fill and remove the filter. Reduced motion controls transitions independently.

1. 从实底开始，仅在背后会滚动内容的常驻层增加轻透效果，底部用一条弱分隔线。内部按钮不重复加滤镜。
2. 输入区、表格、固定列、日期选择器、下拉选项和弹窗正文保持不透明。底层内容不能透进菜单文字。
3. 让实际数据行经过下方检查。增强对比、强制颜色、降低透明度、滤镜不可用或性能受限时还原实底并去掉模糊。减少动态效果单独控制过渡。

## Tokens and motion · 变量与动效

- Use the configured radius for controls, surfaces, popovers and dialogs. In Art the surface roles resolve to `--custom-radius`. Standard desktop controls start at 36px. Preserve a bigger hit area on touch layouts. Keep icon size independent of hit size.
- Derive fills, text and focus from the theme. Use a darker accent for white text on a bright brand fill. Keep error borders visible while focused. Do not copy an exact purple or pink across themes.
- Use `--art-motion-duration-fast` for hover and focus, `--art-motion-duration-base` for ordinary transitions and `--art-motion-duration-slow` for major panel changes. The reference defaults are 180, 260 and 320 ms. Animate only what changes. Avoid moving rows and pointer targets. Opening an overlay must preserve scroll position.
- Tab from a filter to a row action. Open a drawer and its dropdown. Escape should close one layer at a time, returning to the control and then the row. Check the last action above the footer and the same flow with reduced motion.

- 控件、卡片、浮层和弹窗沿用统一配置的圆角，Art 内部各角色都指向 `--custom-radius`。普通桌面控件从 36px 起步，触屏放大操作区，图标尺寸单独控制。
- 主题色派生填充、文字和焦点。亮品牌色搭配白字时加深按钮填充。输入出错时聚焦仍保留错误边框。紫色与粉色是不同主题下的表现。
- 悬停和聚焦用快速动效，普通过渡用基础动效，较大面板变化用慢速动效。参考项目默认分别为 180、260、320 毫秒。只过渡变化的属性，保持行和点击目标稳定，打开浮层保留滚动位置。
- 从查询区用 Tab 到行操作。打开抽屉，再打开下拉框。按 Esc 逐层关闭，焦点先回控件再回原行。检查底栏上方最后一项，开启减少动态效果后重测。
