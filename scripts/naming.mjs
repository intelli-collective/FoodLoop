const [title, branch] = process.argv.slice(2)
const types = 'feat|fix|docs|test|refactor|style|perf|build|ci|chore|revert'
const scopes = 'core|app|ui|donor|recipient|volunteer|qa|docs|repo|release'
const subject = new RegExp('^(' + types + ')\\((' + scopes + ')\\)!?: (\\S.*)$')
const work = new RegExp('^(' + types + ')/(' + scopes + ')-[0-9]{2}-[a-z0-9]+(?:-[a-z0-9]+)*$')
const t = subject.exec(title ?? '')
if (!t || title.length > 72 || /[.\s]$/.test(title)) {
  throw new Error('Expected type(scope): imperative summary, maximum 72 characters. See CONTRIBUTING.md.')
}
if (branch !== undefined) {
  const b = work.exec(branch)
  if (!b || b[1] !== t[1] || b[2] !== t[2]) throw new Error('Branch must match the PR type and scope. See CONTRIBUTING.md.')
}
console.log('Naming check passed.')
