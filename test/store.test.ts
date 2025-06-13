import { describe, expect, it } from 'vitest'
import { applyMiddleware, createSelector, createStore, deepEqual, loggingMiddleware } from '../src'

interface TodoState {
  todos: { id: number; text: string; completed: boolean }[]
  filter: 'all' | 'active' | 'completed'
}

describe('Store', () => {
  it('should create and update store', () => {
    const initialState: TodoState = {
      todos: [],
      filter: 'all',
    }

    const store = createStore(initialState)

    expect(store.getState()).toEqual(initialState)

    store.setState((state) => ({
      todos: [...state.todos, { id: 1, text: 'Test todo', completed: false }],
    }))

    expect(store?.getState().todos).toHaveLength(1)
    expect(store?.getState().todos[0]?.text).toBe('Test todo')
  })

  it('should work with middleware', () => {
    const initialState = { count: 0 }
    const store = applyMiddleware(createStore(initialState), [loggingMiddleware])

    store.setState((state: any) => ({ count: state.count + 1 }))
    expect(store.getState().count).toBe(1)
  })

  it('should work with selectors', () => {
    const initialState: TodoState = {
      todos: [
        { id: 1, text: 'Test', completed: false },
        { id: 2, text: 'Test 2', completed: true },
      ],
      filter: 'all',
    }

    const store = createStore(initialState)

    const selectActiveTodos = createSelector<TodoState, number>(
      (state) => state.todos.filter((todo) => !todo.completed).length
    )

    expect(selectActiveTodos(store.getState())).toBe(1)
  })

  it('should properly compare objects with deepEqual', () => {
    const obj1 = { a: 1, b: { c: 2 } }
    const obj2 = { a: 1, b: { c: 2 } }
    const obj3 = { a: 1, b: { c: 3 } }

    expect(deepEqual(obj1, obj2)).toBe(true)
    expect(deepEqual(obj1, obj3)).toBe(false)
  })
})
