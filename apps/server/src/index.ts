import { appEnv } from '#/app-env'
import cors from 'cors'
import express from 'express'

const port = appEnv.PORT ?? 3000

const app = express()
app.use(
  cors({
    origin: appEnv.FRONTEND_DOMAIN,
  }),
)

// /version endpoint
app.get('/version', (_, res) => {
  res.json({ version: appEnv.VERSION })
})

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`)
})
