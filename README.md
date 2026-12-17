# Art Admin Skills · 企业后台设计技能

**简体中文** · [English](README.en.md)　｜　[技能入口](skills/art-admin/SKILL.md) · [核心风格](skills/art-admin/references/art-style.md) · [验收清单](skills/art-admin/references/review.md)

**把企业后台里最常见的操作串起来。** 用 `art-admin` 让编程助手设计工作台、整理查询表格、实现业务表单，或检查抽屉和弹窗的键盘操作。设计取自 Art Supabase Pro，适用于 Vue 3、Element Plus 及已有组件体系的 Web 项目。

Bilingual Agent Skills for enterprise admin UI, dashboards, data tables, forms and accessibility reviews.

[Pro 项目 · Gitee](https://gitee.com/art-si/art-supabase-pro) · [GitHub 镜像](https://github.com/art-si/art-supabase-pro) · [在线体验](https://art-si.github.io/art-supabase-pro/) · [应用管理](https://art-si.github.io/art-supabase-pro/#/system/application) · [移动端液态玻璃技能](https://gitee.com/art-si/liquid-glass-skills)

[![Art Supabase Pro 应用管理卡片视图，页面摘要、筛选和双列应用卡片](gallery/application-cards.jpg)](gallery/application-cards.jpg)

## 从一次编辑看设计

管理员从卡片找到「平台管理」，切到表格核对各端的开放情况，再打开右侧抽屉修改应用说明。页面始终保留当前应用、查询条件与操作入口。设计时还要照顾保存后的返回位置与键盘焦点。

| 比较多条记录 | 修改一条记录 |
| --- | --- |
| [![应用管理的表格视图](gallery/application-table.jpg)](gallery/application-table.jpg) | [![平台管理编辑抽屉](gallery/application-editor.jpg)](gallery/application-editor.jpg) |
| 卡片和表格沿用同一组查询条件。状态和操作按列对齐，便于横向核对。 | 保留列表背景，相关字段就近分组，底部持续提供取消和保存。 |

## Web 端的玻璃用在哪里

上方三张图来自 [亿企工场 · 应用管理](https://art-si.github.io/art-supabase-pro/#/system/application) 同一页面的实际操作。当前浅色顶栏采用 94% 白色底与 16px 背景模糊。应用卡片、表格和抽屉保持实底，数据滚过顶栏时仍能清楚辨认操作。可选的「银雾」外观采用更轻的 8px 模糊。

[核心风格指南](skills/art-admin/references/art-style.md) 把这些选择讲到控件级，包含侧栏、页签、摘要指标、主色派生、统一圆角、按键焦点、浮层动效与无模糊回退。

## 安装

在目标项目根目录运行。下面的复制工具只使用 Node.js 内置模块，技能本身无需 Node.js、Pro 源码、数据库、账号或密钥。

```sh
git clone --depth 1 https://gitee.com/art-si/art-admin-skills.git
node art-admin-skills/scripts/install.mjs codex
```

按使用工具选择一个命令。已存在同名目录时安装程序会停止，方便先比较本地改动。

| 使用范围 | 命令 | 调用 |
| --- | --- | --- |
| Codex 当前项目 | `node art-admin-skills/scripts/install.mjs codex` | `$art-admin` |
| Codex 当前用户 | `node art-admin-skills/scripts/install.mjs codex --user` | `$art-admin` |
| Claude Code 当前项目 | `node art-admin-skills/scripts/install.mjs claude` | `/art-admin` |
| Claude Code 当前用户 | `node art-admin-skills/scripts/install.mjs claude --user` | `/art-admin` |

**手动安装**　[下载仓库 ZIP](https://gitee.com/art-si/art-admin-skills/repository/archive/master.zip)，将整个 [skills/art-admin](skills/art-admin) 复制到项目的 `.agents/skills/` 或 `.claude/skills/`，保留 `SKILL.md`、`agents`、`references` 和 `assets`。其他兼容 [Agent Skills](https://agentskills.io/specification) 的工具使用各自的技能目录。安装完成后打开新会话。

## 直接试用

> $art-admin 改进订单管理页。让待处理订单更容易找到，保留原有权限和筛选逻辑。编辑后回到原行，验证 1280 × 720 下表格末行和分页能否操作。

> $art-admin 按现有 Vue 3 和 Element Plus 组件实现仓库配置抽屉。把基本信息和开放范围分组，补齐校验失败、提交中、保存失败后重试和键盘返回。

> $art-admin 只评审当前工作台。比较明暗主题、长名称和受限账号的界面。按影响排序，列出复现步骤和修改建议，暂不改代码。

使用 Claude Code 时把示例开头改为 `/art-admin`。提供页面文件、目标用户、常用操作和认可的相邻页面，能让结果更贴近现有项目。

## 离线练习

用浏览器打开下载目录中的 [workspace.html](skills/art-admin/assets/workspace.html)。搜索 **WMS**，切换到表格，编辑说明，输入空格检查校验，再保存有效内容。试试 Esc 退出、Tab 焦点、深色和英文。示例摘取 Pro 应用目录中的 6 个条目。修改仅在当前页面生效，刷新后恢复，不会写回线上业务。

## Pro 业务页面

[![主数据治理总览，包含待治理目录、治理进度与异常提醒](gallery/mdm-governance.png)](gallery/mdm-governance.png)

**主数据治理**　左侧列出待治理目录，右侧用进度环和提醒解释优先级。先给出判断依据，再把入口放到对应事项旁边。

| 运输开单 | 仓储工作台 |
| --- | --- |
| [![按步骤分区的开单表单](gallery/smart-order.png)](gallery/smart-order.png) | [![仓储工作台按任务分组的操作入口](gallery/wms-workbench.png)](gallery/wms-workbench.png) |
| 发货和收货信息并排，底部价格与下一步操作始终可见。 | 高频操作集中排列，右栏呈现需要关注的业务。 |

[![制造执行工作台按工序展示生产进度和异常](gallery/mes-workbench.png)](gallery/mes-workbench.png)

**制造执行**　用工序顺序表达进度，让人能从整体状态找到要处理的环节。

点击图片查看原图。以上 4 张业务图来自 [Pro 项目公开图库](https://gitee.com/art-si/art-supabase-pro/tree/master/screenshots)，与顶部的 3 张线上实拍共同展示不同主题下的布局和交互。在线页面按账号授权开放。安装只复制技能目录。

## 按问题查阅

| 使用场景 | 参考 |
| --- | --- |
| 导航、标题、间距、主题、指标和图表 | [布局与视觉层级](skills/art-admin/references/layout.md) |
| 筛选、排序、勾选、批量、分页、空状态 | [数据工作区](skills/art-admin/references/collections.md) |
| 表单、权限、弹窗、抽屉和操作反馈 | [编辑与浮层](skills/art-admin/references/editing.md) |
| ArtTableQuery、ArtForm、ElTable 等组件如何选用 | [组件映射](skills/art-admin/references/components.md) |
| 如何验证窄屏、异常、键盘和操作闭环 | [验收方法](skills/art-admin/references/review.md) |

## 验证与贡献

在本仓库运行 `node tests/package.cjs` 检查本地引用、两种项目安装和重复安装保护。可选的浏览器回归测试需要 Playwright。

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/workspace.cjs
```

欢迎提供可复现的后台界面问题，请附脱敏截图、窗口尺寸、主题、操作步骤和预期结果。修改通用规则时请同步更新中英文参考和相关测试。
