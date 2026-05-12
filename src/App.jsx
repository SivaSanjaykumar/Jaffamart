import { useState } from 'react'
import Jaffamart from './components/Jaffamart'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Jaffamart/>
    </>
  )
}

export default App
