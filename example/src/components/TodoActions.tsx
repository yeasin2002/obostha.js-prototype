import { useStore } from 'obosthajs'
import React from 'react'
import { todoActions } from '../store/todoActions'
import { selectHasCompletedTodos, selectHasTodos } from '../store/todoSelectors'
import { todoStore } from '../store/todoStore'

export const TodoActions: React.FC = () => {
  const hasCompletedTodos = useStore(todoStore, selectHasCompletedTodos)
  const hasTodos = useStore(todoStore, selectHasTodos)

  if (!hasTodos) return null

  return (
    <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200">
      <button
        onClick={todoActions.markAllComplete}
        className="flex-1 px-4 py-3 text-gray-600 border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200 font-medium"
      >
        Mark All Complete
      </button>
      <button
        onClick={todoActions.clearCompleted}
        disabled={!hasCompletedTodos}
        className={`flex-1 px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 font-medium ${
          hasCompletedTodos
            ? 'text-orange-600 border-orange-300 hover:bg-orange-50 hover:border-orange-400 focus:ring-orange-500'
            : 'text-gray-400 border-gray-200 cursor-not-allowed'
        }`}
      >
        Clear Completed
      </button>
      <button
        onClick={todoActions.deleteAll}
        className="flex-1 px-4 py-3 text-red-600 border border-red-300 rounded-xl hover:bg-red-50 hover:border-red-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200 font-medium"
      >
        Delete All
      </button>
    </div>
  )
}
