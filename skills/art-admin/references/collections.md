# Collections and data · 数据工作区

## Follow a record · 跟随一条记录

**Example.** An administrator looks for a disabled warehouse app, checks its availability and corrects the description. Start with a directory when recognition matters. Switch to a table when comparison matters. Both views read the same query, sorting, permissions and stable record IDs. Preserve page, scroll anchor and selection where meaningful.

**示例。** 管理员查找停用的仓储应用，核对开放状态并修改说明。按名称和图标识别时用卡片，逐项对比时用表格。两种视图共享查询、排序、权限和稳定记录标识。按场景保留页码、滚动锚点与勾选。

| Region · 区域 | Rule · 规则 |
| --- | --- |
| Header · 页头 | Name the collection once. Put create beside its scope. Avoid a second refresh or title inside the table. 集合名称只出现一次，新增紧邻作用范围，表格内避免重复刷新或标题。 |
| Filters · 查询 | Keep frequent conditions visible. Show a count for hidden active filters. Name the reset scope. Commit a new query from page one. 常用条件常驻，折叠条件有生效数量，重置范围清楚，新查询回到第一页。 |
| Directory · 卡片 | Establish icon, name and status first. Give descriptions consistent space. Keep actions aligned with long names and missing images. 图标、名称、状态优先，描述预留稳定空间，长名称和缺图时操作仍对齐。 |
| Table · 表格 | Identity first, decision fields next, contextual actions last. Align numbers by unit and precision. Use real column headers. Offer keyboard access to clipped values. 标识靠前，决策字段居中，操作靠后。相同单位与精度的数字对齐，设置表头语义，截断内容可通过键盘查看。 |
| Bulk actions · 批量 | Show the count and whether selection spans pages. Reconcile selection after filtering. Explain partial failures by record and keep failed rows available for retry. 明示选中数与跨页范围，筛选后校准选中项。部分失败按记录说明并保留重试入口。 |
| Footer · 底部 | Keep pagination reachable. Test the last row above the footer, including a horizontal scrollbar and long translated actions. 分页始终可达，横向滚动条和长操作文案出现时末行仍完整可见。 |

## State transitions · 状态变化

- In a fixed shell, give the content chain a shrinking track such as minmax(0,1fr) or a flex child with min-height zero. Let the data region own scrolling. In a document layout, allow natural flow. Check both short and long lists.
- During refetch retain prior rows if safe, mark them busy and reject stale responses. A failed refresh should offer retry at the same scope. During a tenant or permission change immediately remove out-of-scope data and selection.
- An empty first visit offers creation only with permission. No matches offers clearing filters. Access restricted explains the available next step without exposing hidden records.
- For a tree and detail layout, keep the current parent visible while expanding siblings. Distinguish selected, expanded and checked. Preserve the path or offer a clear return after editing.

- 固定框架给内容链可收缩高度，例如网格 minmax(0,1fr) 或弹性子项最小高度为零。滚动交给主数据区域。自然文档保持正常流。短列表、长列表都要检查。
- 刷新时在权限允许范围内保留旧结果，标记加载中，忽略过期响应。失败后在原条件下重试。切换租户或权限时立即清理已无权查看的数据和选择。
- 首次无数据时按权限提供新增。无匹配时提供清空条件。无权限时说明可行下一步，避免泄露受限记录。
- 树和详情并列时，展开同级节点仍可看到当前父级。选中、展开、勾选分别表达。编辑返回保留路径或提供明确返回入口。
