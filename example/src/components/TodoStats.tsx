import { useStore } from 'obosthajs'
import React from 'react'
import { selectActiveTodosCount, selectCompletedTodosCount } from '../store/todoSelectors'
import { todoStore } from '../store/todoStore'

export const TodoStats: React.FC = () => {
  const activeTasks = useStore(todoStore, selectActiveTodosCount)
  const completedTasks = useStore(todoStore, selectCompletedTodosCount)

  return (
    <div className="flex justify-between items-center mb-6 text-sm text-gray-600">
      <span>{activeTasks} active tasks</span>
      <span>{completedTasks} completed</span>
    </div>
  )
}
