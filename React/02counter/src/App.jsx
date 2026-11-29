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
    
    // counter = counter + 1;
    // setCounter(counter)
    // counter = counter + 1;
    // setCounter(counter);
    //Even is I use multiple methods only time setCounter will run because a batch will be made and inside the batch fibre will see same work being done therefore only one will run

    //If explicity I want to repeat same work then use this
    // setCounter(prevCounter => prevCounter + 1);
    // setCounter(prevCounter => prevCounter + 1);
    // setCounter(prevCounter => prevCounter + 1);
    // setCounter(prevCounter => prevCounter + 1);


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
