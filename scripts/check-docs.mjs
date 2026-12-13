import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { strict as assert } from 'node:assert'

const archive = 'docs/reference/FoodLoop-V5.zip'
const sha = 'b0ff69735314775eebef2b89f030af8ffac5b9f93f6dd3283e1600e362ae0973'
assert.equal(createHash('sha256').update(readFileSync(archive)).digest('hex'), sha, 'Unexpected V5 export')
const read = path => readFileSync(path, 'utf8')
const index = read('docs/reference/SCREENS.md')
const rows = [...index.matchAll(/^\| (\w+) \| M[1-4] \| .*? \| `([\w.-]+\.dc\.html)` \|$/gm)]
assert.equal(rows.length, 63, 'Expected 62 boards plus cover')
for (const key of [1, 2]) assert.equal(new Set(rows.map(r => r[key])).size, 63)
assert(index.includes(sha))
const viewMap = read('docs/DESIGN.md').split('## View families').at(-1)
for (const [, id] of rows) {
  if (id !== 'Main') assert(new RegExp('\\b' + id + '\\b').test(viewMap), 'Missing view mapping ' + id)
}
const docs = ['README.md', 'AGENTS.md', 'CLAUDE.md', 'CONTRIBUTING.md', '.github/pull_request_template.md']
for (const base of ['docs', 'src']) {
  for (const path of readdirSync(base, { recursive: true })) {
    if (path.endsWith('.md')) docs.push(join(base, path))
  }
}
for (const file of docs) {
  for (const [, url] of read(file).matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(url)) continue
    assert(existsSync(resolve(dirname(file), url.split('#')[0])), file + ' has broken link ' + url)
  }
}
console.log('Checked ' + docs.length + ' documents, V5 checksum, cover and 62 board mappings.')
