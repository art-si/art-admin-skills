---
name: art-admin
description: Design, implement or review enterprise admin web interfaces in the Art Supabase Pro style, including frosted navigation and Silver Mist surfaces. Use for Vue 3 and Element Plus workspaces, dashboards, data tables, filters, forms, drawers, dialogs, dark themes and keyboard UX. 适用于企业管理后台、工作台、轻玻璃顶栏、银雾风格、查询表格、业务表单、权限配置、弹窗抽屉、明暗主题、动效与界面验收。
---

# Art Admin · 企业后台设计

Respond in the user's language. The host application owns the data, authorization, navigation, components and theme. This directory is self-contained. Do not assume Art source, a backend or a specific UI library is installed.

使用用户的语言。沿用宿主的数据、权限、导航、组件和主题。技能目录可独立使用，无需安装原项目或连接后台。

## Start with the work · 从操作开始

For a new Art-style interface, first read [the visual recipe · 核心风格](references/art-style.md). Use subtle glass on persistent navigation, solid data surfaces, consistent radii and one configurable accent. 设计 Art 风格页面时先读核心风格，常驻导航轻透，数据表面实底，统一圆角，由一个可配置的主色统领操作状态。

1. **Choose scope.** For an audit, reproduce and rank problems with evidence. For implementation, find the current route, an approved neighbor, theme variables, data states and existing tests. Preserve URLs, access checks, validation, unsaved changes and user preferences.
2. **Describe one loop.** Name the person, the decision, the primary action, and the context to retain on return. Example — a dispatcher filters late shipments, opens one record, and returns to the same row, query and page.
3. **Choose a layout.** Route only to relevant references below. Establish one page identity, one prominent next action per region, a work surface and an explicit scroll owner. Use quiet separators and alignment. Spend contrast on priority, selection, focus and exceptions.
4. **Implement in the host.** Map roles to existing components before creating anything. Keep effects short and interruptible. Verify loading, empty, failure, populated, restricted and pending states on a real page.
5. **Deliver evidence.** State the scenarios, widths, theme and input methods actually tested. Give the smallest useful correction for each issue. Distinguish observations, proposed changes and untested paths.

1. **划定范围。** 评审时复现问题，按影响排序。实现时先看当前路由、认可的相邻页面、主题变量、数据状态和已有测试。保留地址、鉴权、校验、未保存内容和用户偏好。
2. **写清一个操作闭环。** 明确谁做决定、下一步做什么、返回时保留什么。例如调度员筛出超时运单，打开详情后回到原筛选、页码和记录。
3. **选择布局。** 按下表读取相关参考。页面身份只出现一次，每个操作区有清晰的主操作，主内容和滚动区域有明确边界。通过对齐和细分隔组织内容，给优先级、选中、焦点和异常留出对比度。
4. **复用现有实现。** 先找项目组件。动效简短、允许中断。用真实页面验证加载、空、失败、有数据、权限受限和处理中状态。
5. **交付证据。** 说明实际验证的情境、宽度、主题和输入方式。按问题给出可行的最小修改，分清已观察、建议和未测范围。

## Read on demand · 按任务查阅

| Task · 任务 | Reference · 参考 |
| --- | --- |
| Navigation, dashboard, density, themes · 导航、工作台、密度、主题 | [Layout and visual roles · 布局与视觉层级](references/layout.md) |
| Directory, search, table, pagination · 应用目录、筛选、表格、分页 | [Collections and data · 数据工作区](references/collections.md) |
| Permissions, editing, confirmation, feedback · 权限、表单、确认、反馈 | [Editing and overlays · 编辑与浮层](references/editing.md) |
| Vue, Element Plus or a different stack · 组件选择与迁移 | [Component mapping · 组件映射](references/components.md) |
| Review, regression tests · 评审与回归 | [Acceptance protocol · 验收方法](references/review.md) |
| Try the list → edit → return loop locally · 本地体验筛选、编辑和返回 | [Offline example · 离线示例](assets/workspace.html) |

The example uses a local excerpt of the Pro application directory. Edits stay in memory. Follow the host's tokens and component conventions in product code.
示例摘取 Pro 应用目录的部分条目。修改只保留在页面内存中，接入业务项目时按项目组件和设计变量实现。
