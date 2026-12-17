# Acceptance protocol · 验收方法

Use synthetic records or an authorized test account. Avoid publishing account details, access tokens, internal URLs or customer records. Exercise mutating actions only in an authorized disposable environment.

使用虚构记录或获授权的测试账号。对外发布前检查账号信息、访问凭据、内部地址和客户记录。实际写操作只在获授权、可恢复的测试环境进行。

| Probe · 检查 | Pass condition · 通过条件 |
| --- | --- |
| 1440 × 900 and 1280 × 720 · 常见桌面与矮屏 | Main action visible, last row and pagination reachable, no page-level horizontal overflow · 主操作可见，末行与分页可达，无整页横向溢出 |
| 768 and 390 CSS px, 200% zoom · 窄屏与缩放 | Priorities remain clear, controls wrap, drawer and form errors remain reachable · 优先级明确，控件可换行，抽屉与错误提示可达 |
| Light, dark, border, shadow, high contrast · 主题和显示模式 | Text, dividers, status, focus and selected states survive in supported modes · 各支持模式下文字、边界、状态、焦点与选中可辨 |
| Long name, long token, missing icon, zero, null · 长文案、缺图、零和空值 | No overlap, full text recoverable, absence and numeric zero distinguishable · 无重叠，能读完整内容，可区分缺失与零 |
| Slow, stale, empty, denied, failed, retry · 慢响应、过期、空、无权限、失败、重试 | Latest authorized result wins. No invented values, leaked rows or lost drafts · 最后生效的授权结果正确，数据真实，隔离有效，草稿保留 |
| Tab, Shift+Tab, Enter, Escape, reduced motion · 键盘与减少动效 | Visible focus, logical order, labeled icons, no focus behind a modal, return to source · 焦点可见，顺序合理，图标有名称，模态时焦点受控，关闭后返回 |
| Rapid view switches and double submit · 快速切换和重复提交 | No stale overlay, duplicated request or unexpected scroll reset · 无残留遮罩、重复提交或意外回顶 |

## Rehearse the example · 复现实例

Open [the local example](../assets/workspace.html). Search for WMS, change the view, edit the description, try an empty value, repair it and save. Check that the query survives and focus returns to the matching control. Use a nonsense query and reset. Change language and theme. Reload to discard changes.

打开[本地示例](../assets/workspace.html)。搜索 WMS，切换视图，编辑说明，尝试空值，修正并保存。检查条件保留、焦点返回原入口。输入不存在的内容并重置。切换语言和明暗主题。重新加载可清空演示修改。

## Report · 报告

For each finding record location, exact steps, expected and observed results, user impact, minimal fix and retest. Prioritize blocked or incorrect operations, then friction, then cosmetics. List unverified platforms explicitly. Never infer runtime behavior from screenshots.

每个问题记录位置、步骤、预期与实际结果、用户影响、最小修复和复测。先处理阻断或误操作，再处理使用阻力与细节。明确未测平台，静态截图无法验证运行行为。
