import React from 'react'
import { createStore, useStore, useStoreActions } from '../../src'
import { createSelector } from '../../src/utils'

// Define your store's state type
interface TodoState {
  todos: Array<{ id: number; text: string; completed: boolean }>
  filter: 'all' | 'active' | 'completed'
}

// Create the store with initial state
const todoStore = createStore<TodoState>({
  todos: [],
  filter: 'all',
})

// Create selectors
const selectFilteredTodos = createSelector<TodoState, TodoState['todos']>((state) => {
  switch (state.filter) {
    case 'active':
      return state.todos.filter((todo) => !todo.completed)
    case 'completed':
      return state.todos.filter((todo) => todo.completed)
    default:
      return state.todos
  }
})

// Components
export const TodoList: React.FC = () => {
  const todos = useStore(todoStore, selectFilteredTodos)
  const setTodoState = useStoreActions(todoStore)

  const toggleTodo = (id: number) => {
    setTodoState((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    }))
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li
          key={todo.id}
          onClick={() => toggleTodo(todo.id)}
          style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
        >
          {todo.text}
        </li>
      ))}
    </ul>
  )
}

export const AddTodo: React.FC = () => {
  const setTodoState = useStoreActions(todoStore)
  const [text, setText] = React.useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return

    setTodoState((state) => ({
      todos: [...state.todos, { id: Date.now(), text: text.trim(), completed: false }],
    }))
    setText('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
      />
      <button type="submit">Add Todo</button>
    </form>
  )
}

export const FilterButtons: React.FC = () => {
  const filter = useStore(todoStore, (state) => state.filter)
  const setTodoState = useStoreActions(todoStore)

  const setFilter = (newFilter: TodoState['filter']) => {
    setTodoState({ filter: newFilter })
  }

  return (
    <div>
      <button disabled={filter === 'all'} onClick={() => setFilter('all')}>
        All
      </button>
      <button disabled={filter === 'active'} onClick={() => setFilter('active')}>
        Active
      </button>
      <button disabled={filter === 'completed'} onClick={() => setFilter('completed')}>
        Completed
      </button>
    </div>
  )
}
