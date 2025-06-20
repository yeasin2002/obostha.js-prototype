import { createStore } from 'obosthajs'
import { Todo } from '../types/todo'

export interface TodoState {
  todos: Todo[]
}
export const defaultTodo = [
  {
    id: 1,
    text: 'Complete project documentation',
    completed: false,
    isEditing: false,
  },
  {
    id: 2,
    text: 'Review code with the team',
    completed: true,
    isEditing: false,
  },
  { id: 3, text: 'Deploy to production', completed: false, isEditing: false },
  { id: 4, text: 'Update user interface', completed: false, isEditing: false },
  {
    id: 5,
    text: 'Fix bug in authentication',
    completed: true,
    isEditing: false,
  },
]

const initialTodos: Todo[] = []

const initialState: TodoState = {
  todos: initialTodos,
}

export const todoStore = createStore(initialState)
