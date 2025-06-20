import { todoStore } from './todoStore'
import { Todo } from '../types/todo'

export const todoActions = {
  addTodo: (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
      isEditing: false,
    }

    todoStore.setState((state) => ({
      todos: [...state.todos, newTodo],
    }))
  },

  toggleTodo: (id: number) => {
    todoStore.setState((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    }))
  },

  editTodo: (id: number) => {
    todoStore.setState((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, isEditing: true } : { ...todo, isEditing: false }
      ),
    }))
  },

  saveTodo: (id: number, text: string) => {
    todoStore.setState((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, text, isEditing: false } : todo
      ),
    }))
  },

  cancelEdit: (id: number) => {
    todoStore.setState((state) => ({
      todos: state.todos.map((todo) => (todo.id === id ? { ...todo, isEditing: false } : todo)),
    }))
  },

  deleteTodo: (id: number) => {
    todoStore.setState((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    }))
  },

  markAllComplete: () => {
    todoStore.setState((state) => ({
      todos: state.todos.map((todo) => ({ ...todo, completed: true })),
    }))
  },

  clearCompleted: () => {
    todoStore.setState((state) => ({
      todos: state.todos.filter((todo) => !todo.completed),
    }))
  },

  deleteAll: () => {
    todoStore.setState({ todos: [] })
  },
}
