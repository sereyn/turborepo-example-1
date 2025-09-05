import { useEffect, useState } from 'react'
import { appEnv } from './app-env'

function App() {
  const [version, setVersion] = useState('')

  useEffect(() => {
    fetch(new URL('/version', appEnv.VITE_SERVER_URL).toString())
      .then(async (res) => {
        setVersion((await res.json()).version)
      })
      .catch(console.error)
  }, [])

  return <h1>Version: {version}</h1>
}

export default App
