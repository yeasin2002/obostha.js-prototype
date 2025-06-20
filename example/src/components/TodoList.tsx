import { useStore } from 'obosthajs'
import React from 'react'
import { selectTodos } from '../store/todoSelectors'
import { todoStore } from '../store/todoStore'
import { TodoItem } from './TodoItem'

export const TodoList: React.FC = () => {
  const todos = useStore(todoStore, selectTodos)

  if (todos.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <svg
          className="w-16 h-16 mx-auto mb-4 text-gray-300"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
            clipRule="evenodd"
          />
        </svg>
        <p className="text-lg font-medium">No todos yet</p>
        <p className="text-sm">Add your first todo to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-3 mb-6">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}
