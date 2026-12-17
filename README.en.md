# Art Admin Skills

[简体中文](README.md) · **English**　|　[Skill](skills/art-admin/SKILL.md) · [Core style](skills/art-admin/references/art-style.md) · [Review checklist](skills/art-admin/references/review.md)

**Design the path from a list to a decision and back.** Use `art-admin` with a coding agent to build an operations dashboard, simplify filters, implement a business form or review a keyboard workflow. Based on Art Supabase Pro, the skill maps to Vue 3, Element Plus and other existing web design systems.

中英文企业后台设计技能，覆盖管理系统、工作台、查询表格、业务表单、抽屉、弹窗、响应式布局和无障碍验收。

[Pro on Gitee](https://gitee.com/art-si/art-supabase-pro) · [GitHub mirror](https://github.com/art-si/art-supabase-pro) · [Live project](https://art-si.github.io/art-supabase-pro/) · [Application management](https://art-si.github.io/art-supabase-pro/#/system/application) · [Mobile Liquid Glass skill](https://gitee.com/art-si/liquid-glass-skills)

[![Art Supabase Pro application directory with a summary, filters and a two-column grid](gallery/application-cards.jpg)](gallery/application-cards.jpg)

## One task, three views

Find Platform Management in the directory, switch to the table to compare available channels and open the drawer to review its description. Keep the filters, row and keyboard position intact when the user returns.

| Compare records | Edit one record |
| --- | --- |
| [![Table view of the application registry](gallery/application-table.jpg)](gallery/application-table.jpg) | [![Platform Management edit drawer](gallery/application-editor.jpg)](gallery/application-editor.jpg) |
| Share filters between the directory and the table. Align status and actions for comparison. | Keep the list visible behind the editor. Group related fields and keep Cancel and Save reachable. |

## Where the glass belongs

The three images above capture the same live [Application management page](https://art-si.github.io/art-supabase-pro/#/system/application). Its light header uses a 94% white fill with 16px of backdrop blur. Cards, tables and the editing drawer keep solid surfaces so text stays legible. The optional Silver Mist skin uses a gentler 8px header blur.

The [visual recipe](skills/art-admin/references/art-style.md) covers navigation, summary metrics, accent colors, corner radii, keyboard focus, overlay motion and fallbacks without blur.

## Install

Run these commands from your target project. The helper uses only Node.js built-ins. The skill itself requires no runtime, Pro checkout, account, database or credentials.

```sh
git clone --depth 1 https://gitee.com/art-si/art-admin-skills.git
node art-admin-skills/scripts/install.mjs codex
```

Choose one installation scope. If the destination exists, the installer stops so you can compare any local changes before updating.

| Scope | Command | Invoke |
| --- | --- | --- |
| Codex project | `node art-admin-skills/scripts/install.mjs codex` | `$art-admin` |
| Codex user | `node art-admin-skills/scripts/install.mjs codex --user` | `$art-admin` |
| Claude Code project | `node art-admin-skills/scripts/install.mjs claude` | `/art-admin` |
| Claude Code user | `node art-admin-skills/scripts/install.mjs claude --user` | `/art-admin` |

**Manual installation**　[Download the repository ZIP](https://gitee.com/art-si/art-admin-skills/repository/archive/master.zip). Copy the whole [skills/art-admin](skills/art-admin) folder into `.agents/skills/` or `.claude/skills/` in your project. Keep `SKILL.md`, `agents`, `references` and `assets` together. For other tools supporting [Agent Skills](https://agentskills.io/specification), use their skills directory. Start a new session.

## Prompts to try

> $art-admin Improve the order list. Make pending orders easy to find. Keep permissions and query behavior intact. Return to the original row after an edit and verify the last row and pagination at 1280 × 720.

> $art-admin Build a warehouse settings drawer using our existing Vue 3 and Element Plus components. Group identity and availability. Cover validation, pending saves, retry after failure and keyboard focus return.

> $art-admin Review the current dashboard without editing code. Check both themes, long names and restricted accounts. Rank findings by impact and include reproduction steps and suggested fixes.

In Claude Code, start with `/art-admin`. Include the target files, audience, frequent action and an approved neighboring screen for better results.

## Try it offline

Open [workspace.html](skills/art-admin/assets/workspace.html) from the downloaded folder in your browser. Search for **WMS**, switch to the table and edit the description. Try whitespace to trigger validation, then save a valid change. Try Escape, Tab, dark mode and language switching. The example uses six entries from the Pro application directory. Changes stay in memory, never reach the live project and disappear on reload.

## Pro business screens

[![Master data governance with a work queue, progress and exceptions](gallery/mdm-governance.png)](gallery/mdm-governance.png)

**Master data governance**　A work queue on the left and a progress summary on the right help users decide which issue to resolve next.

| Transport order entry | Warehouse workspace |
| --- | --- |
| [![Grouped order entry form](gallery/smart-order.png)](gallery/smart-order.png) | [![Warehouse actions organized by task](gallery/wms-workbench.png)](gallery/wms-workbench.png) |
| Sender and recipient share a row. Price and the next step remain visible below. | Group frequent operations together and place supporting information in a side column. |

[![Manufacturing workspace with production steps and exceptions](gallery/mes-workbench.png)](gallery/mes-workbench.png)

**Manufacturing**　The production sequence helps people locate the step that needs attention.

Click any image to inspect the original. These four business screens come from the [public Pro gallery](https://gitee.com/art-si/art-supabase-pro/tree/master/screenshots). Together with the three live captures above, they show the same design principles across different themes. The live site may require sign-in and permissions. The installer copies only the skill.

## Reference map

| Task | Read |
| --- | --- |
| Navigation, hierarchy, spacing, themes, metrics | [Layout and visual roles](skills/art-admin/references/layout.md) |
| Search, sorting, selection, bulk actions, paging | [Collections and data](skills/art-admin/references/collections.md) |
| Forms, permission states, drawers, dialogs, feedback | [Editing and overlays](skills/art-admin/references/editing.md) |
| Mapping ArtTableQuery, ArtForm, ElTable and equivalents | [Component mapping](skills/art-admin/references/components.md) |
| Narrow windows, failure states, keyboard and return paths | [Acceptance protocol](skills/art-admin/references/review.md) |

## Test and contribute

From the repository root run `node tests/package.cjs` to check local references, both project installs and overwrite protection. Optional browser tests use Playwright.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/workspace.cjs
```

For a reproducible issue, include a sanitized screenshot, viewport, theme, steps and expected outcome. Keep both languages and relevant tests up to date when changing a shared rule.
