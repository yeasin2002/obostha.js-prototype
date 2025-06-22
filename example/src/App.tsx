import React from 'react'
import { useBearStore } from './store/counter.store'

const App = () => {
  const bears = useBearStore((s) => s.bears)
  const increase = useBearStore((s) => s.increasePopulation)
  const reset = useBearStore((s) => s.removeAllBears)
  return (
    <div className="p-8">
      <div>Bears: {bears}</div>

      <div className="flex gap-4 mt-4">
        <button onClick={increase} className="btn btn-default">
          Add One
        </button>
        <button className="btn btn-green" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  )
}

export default App
