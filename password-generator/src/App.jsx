import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setcharAllowed] = useState(false)
  const [password, setpassword] = useState('')
  const [copied, setcopied] = useState(false)

  const passwordref = useRef(null)

  const copypassword = () => {
    window.navigator.clipboard.writeText(password)
    passwordref.current?.select()

    setTimeout(() => {
      setcopied(false)
    }, 2000);
    setcopied(true)
  }
  const generatepassword = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str+= "0123456789"
    if(charAllowed) str+= "!@#$%^&*()_+"

    for (let i = 1; i<length; i++){
      const char = Math.floor(Math.random()*str.length+1)
      pass += str.charAt(char)
    }

    setpassword(pass)
  },[length, numberAllowed , charAllowed])

  useEffect(() => {
    generatepassword()
  }, [length, numberAllowed, charAllowed])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-800'>
        <h1 className='text-white text-center my-3'> Password Generator </h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input type="text" value={password} className='="outline-none w-full py-1 px-3 bg-white' readOnly ref={passwordref} placeholder='Password' />
          <button className={`outline-none ${copied ? "bg-green-700" :  "bg-blue-400"} text-white px-3 py-0.5 shrink-0 transition-all duration-300 ease-in-out delay-50`} onClick={copypassword} 
          >{copied ? "Copied" : "Copy"}</button>
        </div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type="range" min={6} max={100} value={length} className='cursor-pointer' onChange={(e) => setLength(e.target.value)} />
            <label htmlFor="length">Length : {length}</label>
          </div>


          <div className='flex items-center gap-x-1'>
            <input type="checkbox" defaultChecked={numberAllowed} id="number" onChange={() => {
              setNumberAllowed((prev => !prev))
            }} />
            <label htmlFor="number">Numbers</label>

            <input type="checkbox" defaultChecked={charAllowed} id="char" onChange={() => {
              setcharAllowed((prev => !prev))
            }} />
            <label htmlFor="char">Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
