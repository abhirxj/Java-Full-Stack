import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15)
  const addValue = () => {
    
    counter = counter + 1;
    setCounter(counter)
    console.log("clicked",counter);
  }
  const removeValue= () => {

    counter = counter - 1;
    setCounter(counter)
    console.log("clicked",counter);
  } 

  // let counter = 15;
  return (
    <>
      <h1>Deepa Aur Virendra</h1>
      <h2>Marriage Years: {counter}</h2>

      <button onClick= {addValue}>Add Value {counter}</button>
      <br/>
      <button onClick= {removeValue} >Remove Value {counter}</button>
    </>
  )

  
}

export default App
