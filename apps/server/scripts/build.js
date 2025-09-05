import { spawnSync } from 'child_process'
import { readFileSync } from 'fs'
import { join } from 'path'

const packageJsonPath = join(process.cwd(), 'package.json')
const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'))
const version = packageJson.version

console.log(`Building version: ${version}`)

// ============ Lint =============

let tscCmd = 'tsc --noEmit'

const tscResult = spawnSync(tscCmd, {
  shell: true,
  stdio: 'inherit',
})

if (tscResult.status !== 0) {
  process.exit(tscResult.status)
}

// ============ Bundle =============

let pkgrollCmd = 'pkgroll'
pkgrollCmd += ` --env.VERSION=${version}`

const pkgrollResult = spawnSync(pkgrollCmd, {
  shell: true,
  stdio: 'inherit',
})

if (pkgrollResult.status !== 0) {
  process.exit(pkgrollResult.status)
}
