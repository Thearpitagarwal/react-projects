import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from "./components/Navbar"
import Carasouel from './components/Carousel'

function App() {
  const [count, setCount] = useState(0)
  const currentUser = {
    name: "Rimjhim",
    avatar: '/image.jpeg',
  };
  return (
    <>
      <Card user={currentUser} />
      <Carasouel name="Rimjhim"/>
    </>
  )
}

export default App
