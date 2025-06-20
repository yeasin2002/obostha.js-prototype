import React from 'react'
import { TodoActions } from './components/TodoActions'
import { TodoInput } from './components/TodoInput'
import { TodoList } from './components/TodoList'
import { TodoStats } from './components/TodoStats'

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Todo Manager</h1>
          <p className="text-gray-600">Stay organized and productive</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <TodoInput />
          <TodoStats />
          <TodoList />
          <TodoActions />
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Built with TypeScript + SWC, Tailwind CSS, and obosthajs.js</p>
        </div>
      </div>
    </div>
  )
}

export default App
