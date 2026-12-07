import { useState } from 'react'
import './App.css'

function App() {
  console.log(import.meta.env.VITE_APP_APPWRITE_URL);
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 > React blog with appwrite</h1>
    </>
  )
}

export default App
