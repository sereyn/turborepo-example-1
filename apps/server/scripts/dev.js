import { spawnSync } from 'child_process'
import { readFileSync } from 'fs'
import { join } from 'path'

const packageJsonPath = join(process.cwd(), 'package.json')
const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'))
const { version } = packageJson

process.env.VERSION = version

const cmd = 'tsx watch src/index.ts'

console.log(`Running server version: ${version}`)
console.log(`> ${cmd}`)

const res = spawnSync(cmd, {
  stdio: 'inherit',
  shell: true,
})

if (res.status !== 0) {
  process.exit(res.status)
}
