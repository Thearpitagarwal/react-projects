import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState('olive')

  return (
    <div className='w-full h-screen duration-200 bg-blue-100' style ={{backgroundColor:color}}>

      <div className='fixed flex flex-wrao justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-3 shawdow-lg bg-white px-3 py-2 rounded-3xl'>
            <button className='outline-none px-4 py-1 rounded-full text-black shadow-lg bg-red-400' onClick={() => setColor('red')}>Red</button>
            <button className='outline-none px-4 py-1 rounded-full text-black shadow-lg bg-green-300' onClick={() => setColor('green')}>Green</button>
            <button className='outline-none px-4 py-1 rounded-full text-black shadow-lg bg-blue-300' onClick={() => setColor('blue')}>Blue</button>
        </div>
      </div>

    </div>
  )
}

export default App
