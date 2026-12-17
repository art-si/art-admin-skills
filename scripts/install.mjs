import { cpSync, existsSync, mkdirSync, realpathSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const usage = 'node scripts/install.mjs codex|claude [--user | --project PATH]'
const [tool, flag, project, ...extra] = process.argv.slice(2)
if (
  !['codex', 'claude'].includes(tool) ||
  extra.length ||
  !(flag === undefined || (flag === '--user' && !project) || (flag === '--project' && project))
) {
  console.error(usage)
  process.exit(2)
}
const skill = 'art-admin'
const source = fileURLToPath(new URL('../skills/' + skill + '/', import.meta.url))
const base = realpathSync(flag === '--user' ? homedir() : resolve(project || '.'))
const target = join(base, tool === 'codex' ? '.agents' : '.claude', 'skills', skill)
for (const file of [
  'SKILL.md',
  'agents/openai.yaml',
  'assets/workspace.html',
  'references/review.md'
]) {
  if (!existsSync(join(source, file))) throw new Error('Incomplete skill · 技能包缺少 ' + file)
}
if (existsSync(target)) {
  console.error('Already installed. Compare before replacing · 已存在，请比较后再更新\n' + target)
  process.exit(1)
}
mkdirSync(target, { recursive: true })
cpSync(source, target, { recursive: true, force: false, errorOnExist: true })
console.log('Installed · 已安装\n' + join(target, 'SKILL.md'))
