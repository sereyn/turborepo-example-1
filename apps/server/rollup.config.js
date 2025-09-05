import typescript from '@rollup/plugin-typescript'
import replace from '@rollup/plugin-replace'
import resolve from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import json from '@rollup/plugin-json'
import { join } from 'path'
import { readFileSync } from 'fs'

const packageJsonPath = join(process.cwd(), 'package.json')
const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'))

/**
 * @type {import('rollup').RollupOptions}
 */
const config = {
  input: 'src/index.ts',
  output: {
    file: 'dist/index.mjs',
    format: 'es',
  },
  plugins: [
    replace({
      preventAssignment: true,
      values: {
        'process.env.VERSION': JSON.stringify(packageJson.version),
      },
    }),
    resolve({
      preferBuiltins: true,
    }),
    commonjs(),
    json(),
    typescript(),
  ],
  external: [], // No external dependencies; bundle everything
}

export default config
