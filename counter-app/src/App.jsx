import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15)

  const addValue = () => {
    setCounter(counter=counter+1)
  }

  const removeValue = () => {
    setCounter(counter=counter-1)
  }
  return (
    <>
    <center>
      <div>
        <h1>Counter app</h1>
        <h2>Counter Value : {counter}</h2>
        <button onClick={addValue}>Add value</button> {" "}
        <button onClick={removeValue}>Remove Value</button>
        <p>footer : {counter}</p>
      </div>
      </center>
    </>
  )
}

export default App
