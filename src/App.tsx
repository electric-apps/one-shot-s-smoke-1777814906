import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [timestamp, setTimestamp] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTimestamp(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="container">
      <h1>Hello World</h1>
      <time dateTime={timestamp.toISOString()}>{timestamp.toLocaleString()}</time>
    </div>
  )
}

export default App
