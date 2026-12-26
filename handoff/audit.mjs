// Replay an AI review of this handoff. Use Node.js 22+ and Meat Map v0.4.0-alpha.25.
// AI agents wrote and tested this exercise. MIT, see ../docs/ship/LICENSE.txt.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const [tool, dest] = process.argv.slice(2)
if (!tool || !dest || process.argv.length !== 4)
  throw new Error('Usage: node handoff/audit.mjs path/to/map.mjs NEW_OUTPUT')
const cli = resolve(tool)
const here = fileURLToPath(new URL('.', import.meta.url))
const output = resolve(dest)
const address = 'merge-handover/handover@b81302565f4d'
const first = readFileSync(join(here, 'first/docs/handover.md'))
const original = join(here, 'second')
const version = JSON.parse(readFileSync(join(dirname(cli), 'package.json'), 'utf8')).version
const sha = bytes => createHash('sha256').update(bytes).digest('hex')
const mkdir = path => mkdirSync(path, { mode: 0o700 })
mkdir(output)
const save = (path, text) => writeFileSync(path, text, { flag: 'wx', mode: 0o600 })
const log = (path, data) => save(path, JSON.stringify(data, null, 2) + '\n')
function invoke(...args) {
  const cmd = spawnSync(process.execPath, [cli, ...args])
  if (cmd.error) throw cmd.error
  if (cmd.status === null) throw new Error('CLI stopped early')
  return { code: cmd.status, out: cmd.stdout, err: cmd.stderr.toString().trim() }
}
function ok(...args) {
  const r = invoke(...args)
  assert.equal(r.code, 0, r.err)
  return r.out.toString()
}

// Leave the originals alone. Make three packages from the same current files.
const old = JSON.parse(ok('pin', join(here, 'first'), 'handover'))
assert.equal(old.edition.slice(0, 12), address.split('@')[1])
const needed = old.edition + '.md'
function pack(name) {
  const dir = join(output, name)
  mkdir(dir)
  copyFileSync(join(original, 'project.md'), join(dir, 'project.md'))
  const files = ['project.md']
  for (const folder of ['docs', 'views', 'editions']) {
    if (folder === 'editions' && name === 'current-only') continue
    mkdir(join(dir, folder))
    for (const f of readdirSync(join(original, folder), { withFileTypes: true })) {
      assert(f.isFile() && f.name.endsWith('.md'))
      if (folder === 'editions' && name === 'one-edition' && f.name !== needed) continue
      copyFileSync(join(original, folder, f.name), join(dir, folder, f.name))
      files.push(folder + '/' + f.name)
    }
  }
  const manifest = files.sort().map(path => ({ path, sha256: sha(readFileSync(join(dir, path))) }))
  const file = name + '.files.json'
  log(join(output, file), manifest)
  const check = invoke('check', dir)
  const lookup = invoke('lookup', dir, address)
  const result = {
    version, folder: name, files: files.length, manifest: file,
    manifestSha256: sha(readFileSync(join(output, file))),
    check: { exit: check.code, output: check.out.toString().trim() },
    lookup: { exit: lookup.code, bytes: lookup.out.length,
      matchesFirst: lookup.out.equals(first), message: lookup.err }
  }
  log(join(output, name + '.json'), result)
  save(join(output, name + '.stdout'), lookup.out)
  return result
}
const full = pack('full')
const thin = pack('current-only')
const one = pack('one-edition')
assert.deepEqual([full.files, thin.files, one.files], [20, 17, 18])
assert.equal(full.check.exit, 0)
assert.match(full.check.output, /Documents · 15 Links · 22 Needs review · 0/)
assert.deepEqual(thin.check, full.check)
assert.deepEqual(one.check, full.check)
assert.equal(full.lookup.exit, 0)
assert.equal(full.lookup.matchesFirst, true)
assert.match(full.lookup.message, /Historical edition/)
assert.deepEqual(one.lookup, full.lookup)
assert.equal(thin.lookup.exit, 1)
assert.match(thin.lookup.message, /Unknown or ambiguous edition/)

// A separate map records what the reviewer relied on. Its inputs are command results.
const review = join(output, 'review')
mkdir(review)
for (const part of ['docs', 'views', 'editions']) mkdir(join(review, part))
function page(header, title, body) {
  return ['---', ...Object.entries(header).map(([k, v]) => k + ': ' + JSON.stringify(v)),
          '---', '# ' + title, '', body, ''].join('\n')
}
save(join(review, 'project.md'), page({ schema: 'meatmap/1', id: 'delivery',
  origin: 'recorded' }, 'Will the old citation still open?', ''))
const doc = id => join(review, 'docs', id + '.md')
const pin = id => JSON.parse(ok('pin', review, id))
function note(id, role, title, body, inputs = []) {
  const head = { id, role, by: role === 'report' ? 'CLI replay' : 'AI review, adapted',
    origin: role === 'report' ? 'recorded' : 'reconstructed' }
  if (inputs.length) head.uses = inputs.map(pin)
  return page(head, title, body)
}
const block = value => '~~~json\n' + JSON.stringify(value, null, 2) + '\n~~~'
function report(result) {
  const { check, ...record } = result
  return note('lookup', 'report', 'Historical lookup',
    'Ran `node map.mjs lookup ' + result.folder + ' ' + address +
    '` and compared stdout with `first/docs/handover.md`. Paths are relative to the output folder, except for the tool and original article.\n\n' +
    block(record))
}
save(doc('check'), note('check', 'report', 'Checks on the current articles',
  'Ran `node map.mjs check FOLDER` on all three copies with Meat Map ' + version +
  '. The three results agreed.\n\n' + block([full, thin, one].map(r =>
    ({ folder: r.folder, manifest: r.manifest, manifestSha256: r.manifestSha256, ...r.check })))))
save(doc('structure'), note('structure', 'synthesis', 'The current maps passed',
  'Each check found 15 articles, 22 links and an empty review queue. We still need to try the citation.', ['check']))
save(doc('lookup'), report(full))
save(doc('recovery'), note('recovery', 'synthesis', 'The old citation worked on the full copy',
  'The full copy returned all ' + first.length + ' bytes of the earlier handover with a historical warning. Check the same address again if the package changes.', ['lookup']))
save(doc('share'), note('share', 'decision', 'Use the tested copy for the citation exercise',
  'This recommendation was made for the full copy. The current map passed and a reader can recover the earlier wording. Verify both before sharing another copy.', ['structure', 'recovery']))
const order = ['check', 'structure', 'lookup', 'recovery', 'share']
save(join(review, 'views/main.md'), page({ id: 'main', initial: 'share', order },
  'Handoff audit', ''))
const before = JSON.parse(ok('check', review, '--json'))
assert.deepEqual(before.queue, [])
const prior = pin('lookup')
const history = join(review, 'editions', prior.edition + '.md')
copyFileSync(doc('lookup'), history)

log(join(output, 'before.json'), before)
// Change only the lookup report. The recorded reviews stay as written.
function replaceReport(result, stage) {
  writeFileSync(doc('lookup'), report(result))
  const run = invoke('check', review, '--json')
  assert.equal(run.code, 2, run.err)
  const state = JSON.parse(run.out.toString())
  const status = Object.fromEntries(state.nodes.map(n => [n.id, n.freshness]))
  assert.deepEqual(status, { check: 'current', structure: 'current',
    lookup: 'current', recovery: 'review', share: 'blocked' })
  assert.equal(ok('lookup', review, 'delivery/lookup@' + prior.edition), report(full))
  log(join(output, stage + '.json'), state)
  return status
}

// Same answer, different evidence. Keep this result separately for comparison.
const control = replaceReport(one, 'control')
save(join(output, 'control.md'), report(one))
const after = replaceReport(thin, 'after')
ok('render', review, join(output, 'review.html'))
console.log(JSON.stringify({ full, thin, one, control, after, recoveredFirstReport: true }, null, 2))
