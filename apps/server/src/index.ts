import express from 'express'
import { readFileSync } from 'fs'
import { join } from 'path'

const app = express()
const port = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// /version endpoint
app.get('/version', (req, res) => {
  try {
    const pkgPath = join(__dirname, '..', 'package.json')
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'))
    res.json({ version: pkg.version })
  } catch (e) {
    res.status(500).json({ error: 'Could not read version' })
  }
})

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`)
})
