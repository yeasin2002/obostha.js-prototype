import { createSelector } from 'obosthajs'
import { TodoState } from './todoStore'

export const selectTodos = (state: TodoState) => state.todos

export const selectActiveTodos = createSelector((state: TodoState) =>
  state.todos.filter((todo) => !todo.completed)
)

export const selectCompletedTodos = createSelector((state: TodoState) =>
  state.todos.filter((todo) => todo.completed)
)

export const selectActiveTodosCount = createSelector(
  (state: TodoState) => state.todos.filter((todo) => !todo.completed).length
)

export const selectCompletedTodosCount = createSelector(
  (state: TodoState) => state.todos.filter((todo) => todo.completed).length
)

export const selectHasCompletedTodos = createSelector((state: TodoState) =>
  state.todos.some((todo) => todo.completed)
)

export const selectHasTodos = createSelector((state: TodoState) => state.todos.length > 0)
