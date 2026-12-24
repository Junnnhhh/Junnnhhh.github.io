import { writeFile } from 'node:fs/promises'
import { collect } from '../static/js/commits.mjs'

const commits = await collect(process.env.GH_TOKEN)
await writeFile(new URL('../static/activity.json', import.meta.url), JSON.stringify(commits))
console.log('Public commits:', commits.length)
