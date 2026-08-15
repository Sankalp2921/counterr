import { useState } from 'react'
import './App.css'

function App() {

  let [count, setCount] = useState(0)

  const addValue = () => {
    console.log("on clicked", count)
    setCount(count + 1)
  }

  const removeValue = () => {
    setCount(count - 1)
  }

  return (
    <div className="counter-container">

      <h1>Sankalp</h1>

      <h2>Counter Value: {count}</h2>

      <div className="button-container">
        <button onClick={addValue}>
          Add Value
        </button>

        <button onClick={removeValue}>
          Remove Value
        </button>
      </div>

    </div>
  )
}

export default App