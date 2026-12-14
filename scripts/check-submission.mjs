import { readdir, readFile, stat } from 'node:fs/promises'
import { extname, join } from 'node:path'

const fileTypes = {
  'report PDF': ['.pdf'],
  'evaluator README': ['.md', '.txt'],
  'walkthrough video': ['.mp4', '.webm', '.mov'],
}

async function checkSubmission(folder, testedUrl) {
  const entries = await readdir(folder, { withFileTypes: true })
  if (entries.length !== 3 || entries.some(entry => !entry.isFile())) {
    throw new Error('The folder must contain exactly three regular files.')
  }

  const files = new Map()
  for (const [label, extensions] of Object.entries(fileTypes)) {
    const matching = entries.filter(entry => extensions.includes(extname(entry.name).toLowerCase()))
    if (matching.length !== 1) throw new Error(`Expected exactly one ${label}.`)
    const path = join(folder, matching[0].name)
    if ((await stat(path)).size === 0) throw new Error(`${matching[0].name} is empty.`)
    files.set(label, path)
  }

  const readme = await readFile(files.get('evaluator README'), 'utf8')
  const links = readme.match(/https:\/\/[^\s<>()]+/g) ?? []
  const urls = new Set(links.map(link => new URL(link.replace(/[.,;]+$/, '')).href))
  if (urls.size !== 1 || !urls.has(testedUrl.href)) {
    throw new Error('Include the tested prototype URL as the only HTTPS link in the README.')
  }
}

const [folder, url, extra] = process.argv.slice(2)
try {
  if (!folder || !url || extra) throw new Error('Usage: node scripts/check-submission.mjs <folder> <tested-https-url>')
  const testedUrl = new URL(url)
  if (testedUrl.protocol !== 'https:' || testedUrl.username || testedUrl.password) {
    throw new Error('Supply a tested HTTPS URL without embedded credentials.')
  }
  await checkSubmission(folder, testedUrl)
  console.log('Local package structure passed. Signed-out access and submission confirmation require separate checks.')
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
