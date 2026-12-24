import { collect, day, today, start, iso, offset } from './commits.mjs'

const root = document.querySelector('.activity')
const select = root.querySelector('select')
const status = root.querySelector('[role=status]')
const grid = root.querySelector('.grass')
const log = root.querySelector('ol')
const dateOf = item => iso(Date.parse(item.date) + offset)
const countText = n => n + (n === 1 ? ' commit' : ' commits')

function render(data) {
  const rows = data.filter(item => !select.value || item.repo === select.value)
  const counts = new Map()
  for (const item of rows) {
    const key = dateOf(item)
    counts.set(key, (counts.get(key) || 0) + 1)
  }
  const summary = countText(rows.length) + ' · ' + counts.size + (counts.size === 1 ? ' active day' : ' active days')
  status.textContent = summary
  grid.replaceChildren()
  let column = 1
  for (let t = start; t <= today; t += day) {
    const date = new Date(t)
    const weekday = date.getUTCDay()
    if (!weekday && t !== start) column++
    if (date.getUTCDate() === 1 && column <= 51) {
      const label = document.createElement('span')
      label.className = 'month'
      label.textContent = date.toLocaleString('en', { month: 'short', timeZone: 'UTC' })
      label.style.gridArea = '1 / ' + column
      grid.append(label)
    }
    const n = counts.get(iso(t)) || 0
    const cell = document.createElement('i')
    cell.style.gridArea = (weekday + 2) + ' / ' + column
    // Horizontal neighbors are a week apart. Vertical neighbors are a day apart.
    const outside = time => time < start || time > today ||
      new Date(time).getUTCMonth() !== date.getUTCMonth()
    if (weekday === 0 || outside(t - day)) cell.classList.add('edge-top')
    if (weekday === 6 || outside(t + day)) cell.classList.add('edge-bottom')
    if (outside(t - 7 * day)) cell.classList.add('edge-left')
    if (outside(t + 7 * day)) cell.classList.add('edge-right')
    cell.dataset.level = Math.min(4, n)
    cell.title = iso(t) + ' · ' + countText(n)
    cell.onpointerenter = cell.onclick = () => { status.textContent = cell.title }
    grid.append(cell)
  }
  grid.onpointerleave = () => { status.textContent = summary }
  grid.parentElement.scrollLeft = grid.scrollWidth
  log.replaceChildren()
  for (const item of rows.slice(0, 5)) {
    const li = document.createElement('li')
    const link = document.createElement('a')
    link.href = 'https://github.com/' + item.repo + '/commit/' + item.sha
    for (const value of [item.repo.replace(/^Junnnhhh\//i, ''), item.title || item.sha.slice(0,7), dateOf(item)]) {
      const part = document.createElement('span')
      part.textContent = part.title = value
      link.append(part)
    }
    li.append(link)
    log.append(li)
  }
  if (!rows.length) log.textContent = 'No public commits in the past year.'
}

async function load() {
  try {
    const response = await fetch(new URL('../activity.json', import.meta.url))
    if (response.ok) return await response.json()
  } catch { /* Local Hugo builds can run without a snapshot. */ }
  return collect()
}

try {
  const data = (await load()).filter(item => dateOf(item) >= iso(start) && dateOf(item) <= iso(today))
  // Commits arrive newest first, so keep each repository's first appearance.
  const repos = [...new Set(data.map(item => item.repo))]
  for (const repo of repos) select.add(new Option(repo.replace(/^Junnnhhh\//i, ''), repo))
  select.disabled = !repos.length
  select.onchange = () => render(data)
  render(data)
} catch {
  status.textContent = 'Could not load public commits. View activity on GitHub ↗'
}
