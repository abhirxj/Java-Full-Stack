import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)

  let user = {
    username: "Abhiraj",
    age:  22
  }
  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl' >Tailwind test
      </h1>

      <Card channel="chaiaurcode" userObj = {user}  btntext="click me"/>
      <Card channel="Abhiraj Plays" btntext="visit  me"/>

    </>
  )
}

export default App