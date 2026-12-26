/**
 * A fictional release handoff. Run with Node.js 22+ and Meat Map v0.4.0-alpha.25.
 *   node replay.mjs /path/to/meatmap ./new-output
 * All writes go into the new output folder. No packages or network required.
 * MIT, insearcher. Written and tested with AI assistance.
 */
import { strict as assert } from 'node:assert'
import { spawnSync } from 'node:child_process'
import { readFileSync as read, writeFileSync as write, mkdirSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'

const [, , source, output] = process.argv
if (!source || !output || process.argv.length !== 4)
  throw new Error('Usage: node replay.mjs /path/to/meatmap ./new-output')
const cli = resolve(source, 'map.mjs')
const out = resolve(output)
if (!existsSync(cli)) throw new Error('Choose a Meat Map source directory containing map.mjs')
if (existsSync(out)) throw new Error('Choose a fresh output directory')
mkdirSync(out)
const print = v => JSON.stringify(v, null, 2) + '\n'
const load = path => read(path, 'utf8')
function run(status, ...args) {
  const cmd = spawnSync(process.execPath, [cli, ...args], {encoding: 'utf8'})
  if (cmd.error) throw cmd.error
  assert.equal(cmd.status, status, cmd.stderr + cmd.stdout)
  return cmd.stdout
}
function page(file, fields, title, body) {
  const header = Object.entries(fields).map(([k, v]) => k + ': ' + JSON.stringify(v)).join('\n')
  write(file, '---\n' + header + '\n---\n# ' + title + '\n\n' + body + '\n')
}
const cases = [
  // id, corrected p95, declare exact dependencies, retain previous report, expected flags
  ['links', 284, false, true, {}],
  ['pinned', 284, true, true, {speed:'review', ship:'blocked'}],
  ['missing', 284, true, false, {speed:'missing', ship:'blocked'}],
  ['within-limit', 185, true, true, {speed:'review', ship:'blocked'}]
]
const results = {}
for (const [id, ms, pinned, keep, expected] of cases) {
  const root = join(out, id)
  const file = name => join(root, 'docs', name + '.md')
  const pin = name => JSON.parse(run(0, 'pin', root, name))
  mkdirSync(join(root, 'docs'), {recursive:true})
  mkdirSync(join(root, 'views'))
  page(join(root, 'project.md'), {schema:'meatmap/1', id:'release', origin:'example'},
    'Can we ship build 42?', 'A fictional handoff. No real service or deployment is involved.')
  const order = []
  function note(name, role, by, title, body, inputs = []) {
    const meta = {id:name, role, by, origin:'example'}
    if (inputs.length) {
      if (pinned) meta.uses = inputs.map(pin)
      else meta.links = inputs.map(from => ({from, rel:'supports', why:'Input to the release review.'}))
    }
    page(file(name), meta, title, body)
    order.push(name)
  }
  note('rule','question','Release lead','Can we ship build 42?',
    'Ship if p95 latency is at most 200 ms under the test load and every supported client passes the API contract tests.\n\nThese six notes are fictional.')
  note('run','report','Load test','Load test',
    'Build 42 served 500 requests per second for ten minutes. The test measures server response time.\n\n**The p95 latency was 184 ms.**')
  note('api','report','Client tests','API contract tests',
    'Build 42 passed the contract tests for all three supported clients.')
  note('speed','synthesis','Performance reviewer','Latency passed',
    'The load test reported 184 ms at p95. That clears the 200 ms limit by 16 ms.',['rule','run'])
  note('clients','synthesis','Compatibility reviewer','Clients passed',
    'All three supported clients passed. The compatibility requirement is met.',['rule','api'])
  note('ship','decision','Release lead','Ship build 42',
    'Both reviewers signed off. Ship build 42.\n\nThis records the original decision. Check the inputs before acting.\n\n[Explore Meat Map on GitHub](https://github.com/insearcher/meatmap)',['speed','clients'])
  page(join(root,'views','main.md'), {id:'main', order, initial:'ship',
    paths:[{id:'perf',tag:'Latency',title:'Which measurement supported the release?',members:['run','speed','ship']}]},
    'Release review', 'A reading path through the original decision.')
  const before = JSON.parse(run(0, 'check', root, '--json'))
  assert.equal(before.queue.length, 0)
  const previous = pin('run')
  const original = load(file('run'))
  if (keep) {
    mkdirSync(join(root,'editions'))
    write(join(root,'editions', previous.edition + '.md'), original)
  }
  // The only edit to the report is one number. The old decision stays as written.
  write(file('run'), original.replace('184 ms', ms + ' ms'))
  const status = Object.keys(expected).length ? 2 : 0
  const after = JSON.parse(run(status, 'check', root, '--json'))
  assert.equal(after.nodes.length, 6)
  assert.deepEqual(Object.fromEntries(after.queue.map(n => [n.id, n.freshness])), expected)
  assert.equal(after.nodes.find(n => n.id === 'clients').freshness, 'current')
  if (keep) assert.equal(run(0, 'lookup', root, 'release/run@' + previous.edition), original)
  write(join(out,id+'.before.json'), print(before))
  write(join(out,id+'.after.json'), print(after))
  const html = join(out, id + '.html')
  run(0, 'render', root, html)
  const snapshot = JSON.parse(load(html).split('id="graph-data">')[1].split('</script>')[0]).frames[0]
  assert.equal(snapshot.graph.length, 6)
  const flags = graph => Object.fromEntries(graph.nodes.map(n => [n.id, n.freshness]))
  assert.deepEqual(flags(snapshot), flags(after))
  results[id] = {ms, status, flags:flags(after)}
  console.log(id, ms + ' ms', 'exit ' + status, JSON.stringify(expected))
}
write(join(out,'results.json'), print(results))
