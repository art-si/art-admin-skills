# Component mapping · 组件映射

Inspect imports and public types in the receiving project. Names in this table are examples. Confirm slots and props against the installed version. A host with equivalent components needs no Art packages.

先检查接入项目的导入和公开类型。表中的名称是映射示例，按已安装版本核对插槽和参数。有同等组件的项目无需引入 Art 依赖。

| Responsibility · 职责 | Art host when present · 已有 Art 组件 | Other implementations · 其他项目 |
| --- | --- | --- |
| Page identity and actions · 页面身份与操作 | BusinessWorkspaceHeader | Shared page header with an h1 and action group · 公共页头和操作组 |
| Filter, rows, order, paging · 查询、列表、排序、分页 | ArtTableQuery | One query owner + ElTable and ElPagination, or semantic table · 一处管理查询状态 |
| Titled async region · 带标题的异步区域 | ArtSectionCard and ArtSectionTitle | Section with a heading, busy state and retry · 有标题、忙碌状态与重试的分区 |
| Forms · 表单 | ArtForm item configuration · 字段配置 | Host form builder or accessible labeled controls · 宿主表单引擎或带标签的原生控件 |
| Overlay · 浮层 | ArtDrawer and ArtDialog | ElDrawer, ElDialog, native modal dialog or host equivalent · 项目已有弹层 |
| Scrolling · 滚动 | Existing card, drawer or ElScrollbar · 卡片、抽屉或滚动条 | One bounded scroll region per pane · 每个面板限定滚动区域 |

## Implementation order · 实现顺序

1. **Contract.** Identify the source of truth for filters, page, sort, selected IDs, active row, permission and form draft. Keep view mode separate from the query. Reset a page on a new query and ignore superseded replies.
2. **Reuse.** Where ArtForm is present, configure supported fields with field metadata for visibility, disabled state, rules, descriptions and control slots. Use a named slot only for a missing or composite field. Keep validation in one form.
3. **Appearance.** Map the host accent, semantic colors, surfaces, divider, radius, type and motion. In Art projects derive accents from the theme variable and use existing motion tokens. Read the actual popup's computed styles when the host teleports it to the document body.
4. **State and access.** Honor the existing tenant and permission contract. UI visibility cannot enforce access. Reuse approved API and mutation boundaries. Preserve the user's navigation and existing component contracts.
5. **Verify.** Compare with a nearby, working route at equal width and zoom. Check focus and scroll before and after editing. Record failures with actionable steps.

1. **状态归属。** 明确筛选、页码、排序、勾选标识、当前行、权限、表单草稿各自的唯一来源。视图模式独立于查询。新查询回到第一页，忽略已过期的响应。
2. **组件复用。** 有 ArtForm 时，已支持字段使用配置项，显隐、禁用、校验、描述和控件插槽放在字段元数据里。仅在缺少控件或组合控件时使用命名插槽。一个表单统一校验。
3. **视觉接入。** 映射主色、语义色、表面、分隔线、圆角、字号与动效。Art 项目从主题变量派生主色，复用已有动效变量。浮层挂载到文档主体时检查实际弹层的计算样式。
4. **状态与权限。** 遵循现有租户和权限约束。界面显隐无法替代访问控制。复用既有接口与写入边界，保留导航和已有组件契约。
5. **验证。** 与相邻可用路由同宽同缩放对照，检查编辑前后的焦点和滚动位置，记录可复现的问题。
