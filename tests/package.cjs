// Offline validation. No npm dependencies.
const assert = require('node:assert/strict')
const { existsSync, mkdtempSync, readdirSync, readFileSync, statSync, rmSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { join, relative, resolve, dirname, isAbsolute } = require('node:path')
const { spawnSync } = require('node:child_process')
const root = resolve(__dirname, '..')
const source = join(root, 'skills', 'art-admin')
const read = (file) => readFileSync(file, 'utf8')
const inside = (base, file) =>
  !relative(base, file).startsWith('..') && !isAbsolute(relative(base, file))
function list(folder) {
  return readdirSync(folder).flatMap((name) => {
    const file = join(folder, name)
    return statSync(file).isDirectory() ? list(file) : [file]
  })
}
const files = list(source)
assert.match(read(join(source, 'SKILL.md')), /^---\r?\nname: art-admin\r?\ndescription: .+\r?\n---/)
for (const file of [...files, join(root, 'README.md'), join(root, 'README.en.md')]) {
  const content = read(file)
  const links = file.endsWith('.md')
    ? content.matchAll(/\]\(([^)]+)\)/g)
    : file.endsWith('.html')
      ? content.matchAll(/(?:href|src)="([^"]+)"/g)
      : []
  for (const [, link] of links) {
    if (link.startsWith('https://') || link.startsWith('#')) continue
    const target = resolve(dirname(file), link.split('#')[0])
    assert.ok(
      inside(inside(source, file) ? source : root, target) && existsSync(target),
      file + ' → ' + link
    )
  }
}
const project = mkdtempSync(join(tmpdir(), 'art-admin-test-'))
try {
  for (const [tool, folder] of [
    ['codex', '.agents'],
    ['claude', '.claude']
  ]) {
    const run = () =>
      spawnSync(process.execPath, [join(root, 'scripts', 'install.mjs'), tool], {
        cwd: project,
        encoding: 'utf8'
      })
    assert.equal(run().status, 0)
    const installed = join(project, folder, 'skills', 'art-admin')
    assert.equal(run().status, 1)
    assert.equal(list(installed).length, files.length)
    for (const file of files)
      assert.deepEqual(readFileSync(file), readFileSync(join(installed, relative(source, file))))
  }
} finally {
  rmSync(project, { recursive: true, force: true })
}
console.log('PASS · links, standalone installs, overwrite guard and ' + files.length + ' files')
