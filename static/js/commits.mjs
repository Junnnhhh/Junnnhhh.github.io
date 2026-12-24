export const day = 86400000
export const offset = 9 * 3600000
export const today = Math.floor((Date.now() + offset) / day) * day
export const iso = time => new Date(time).toISOString().slice(0, 10)
export const start = today - 364 * day

export async function collect(token) {
  const commits = new Map()
  async function range(from, to) {
    const q = 'author:Junnnhhh is:public author-date:' + iso(from) + '..' + iso(to)
    for (let page = 1; ; page++) {
      const params = new URLSearchParams({ q, sort: 'author-date', order: 'desc', per_page: 100, page })
      const response = await fetch('https://api.github.com/search/commits?' + params, {
        headers: token ? { Authorization: 'Bearer ' + token } : {},
        signal: AbortSignal.timeout(15000)
      })
      if (!response.ok) throw Error('GitHub ' + response.status)
      const { items, total_count, incomplete_results } = await response.json()
      if (incomplete_results || total_count > 1000) {
        if (from === to) throw Error('Incomplete results')
        const mid = Math.floor((from + to) / (2 * day)) * day
        await range(from, mid)
        await range(mid + day, to)
        return
      }
      for (const { repository, sha, commit } of items) {
        if (repository.private !== false) continue
        const repo = repository.full_name
        commits.set(repo + '/' + sha, {
          repo, sha, date: commit.author.date, title: commit.message.split(/\r?\n/)[0]
        })
      }
      if (page * 100 >= total_count) return
    }
  }
  await range(start - day, today)
  return [...commits.values()].sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
}
