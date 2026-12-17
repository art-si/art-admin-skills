# Editing and overlays · 编辑与浮层

## Choose a surface · 选择容器

| Situation · 场景 | Use · 做法 |
| --- | --- |
| One reversible property, little explanation · 单项可恢复设置 | Inline control with immediate confirmation and recovery on failure · 行内操作，及时反馈，失败恢复 |
| Inspect or edit one row while keeping context · 保留列表现场编辑一条记录 | Named side drawer with an independent body and stable footer · 带名称的侧边抽屉，主体独立滚动，底部操作固定 |
| A short decision with consequences · 需要确认的明确决定 | Focused dialog naming the object, scope and consequence · 确认框说明对象、范围和后果 |
| Multiple dependencies, long steps, shareable URL · 复杂步骤、依赖多、需要分享链接 | Dedicated page with progress, return and draft behavior · 独立页面，提供进度、返回和草稿处理 |

## Form structure · 表单结构

Group by decisions in the user's order. Use one column for long prose. Place short paired fields side by side only when the longest label, value and inline error fit. Collapse to one column before clipping. Give units and format hints near the input. A placeholder cannot replace the visible label. Explain read-only fields where users expect to edit.

按用户的决策顺序分组。长文本独占一行，成对短字段只有在最长标签、值和错误提示都放得下时才并排。发生裁切前切为单列。单位和格式说明靠近输入框，保留可见标签。用户预期可编辑的只读字段应说明原因。

- Two or three short exclusive choices work well as radios or a single-select group. For many choices support search and clear selection. Use a switch for an immediately applied setting. Use a checkbox for consent or inclusion with a later save.
- 互斥的两三个短选项可用单选组。选项较多时支持搜索和清除。立即生效的设置可用开关，需保存才提交的勾选项用复选框。
- On submit prevent duplicate requests. Announce progress, preserve entered values on failure, associate errors with fields and focus the first invalid field. After success update only the affected scope and return focus to the source row or a sensible neighbor if it disappeared.
- 提交时防止重复请求并告知进度。失败保留已填内容，将错误与字段关联，聚焦首个无效项。成功后更新受影响区域，焦点回到来源行。原行消失时选择合理的相邻位置。
- A modal needs a programmatic name, a visible exit and a contained tab order. Escape and backdrop clicks follow the same draft policy as Cancel. Close only the topmost layer. On narrow screens keep the title, first error and actions reachable with the keyboard open.
- 模态框提供可访问名称、可见退出方式和内部焦点循环。Esc、遮罩与取消遵循同一草稿保护规则。只关最上层。窄屏打开键盘后仍可到达标题、首个错误和操作。
- A destructive action uses an explicit verb, affected record and scope. Check dependencies and permission through the host's guard. Block if checks fail. Surface related records with authorized navigation, recheck on conflict and never silently cascade.
- 危险操作写清动词、受影响记录与范围。经项目既有守卫校验引用和权限，检查失败即阻止。展示关联记录，按权限提供跳转，并发冲突后重新校验，禁止静默级联。

## Microcopy and motion · 文案与动效

Prefer “Save changes” / “保存修改” and “Retry loading orders” / “重新加载订单”. Replace internal codes in primary messages with what happened, what was retained and what to do. Preserve required disclosures. Motion should explain entry, exit or selection. Reuse the component transition, stop it on reversal, keep targets still and honor reduced motion. Test immediate open → close → reopen.

按钮直接表达结果。主提示写明发生了什么、哪些内容已保留、下一步如何处理，保留必要告知。动效用于解释打开、关闭与选中。复用组件的过渡，快速反向操作时能中断，点击区域保持稳定。验证减少动态效果与连续开关。
