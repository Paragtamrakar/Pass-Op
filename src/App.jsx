import { useState } from 'react'
import Navbar from './Components/Navbar'
import Main from './Components/Main'
import Footer from './Components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Main/>
      <Footer/>
    </>
  )
}

export default App
