// store.ts
import type { Listener, SetState, StateCreator, Store } from './types'

export function createStore<T>(stateCreator: StateCreator<T>): Store<T> {
  let state: T
  const listeners = new Set<Listener>()

  const setState: SetState<T> = (partial) => {
    const nextState =
      typeof partial === 'function' ? (partial as (state: T) => T | Partial<T>)(state) : partial

    if (nextState !== state) {
      state = Object.assign({}, state, nextState)
      listeners.forEach((listener) => listener())
    }
  }

  const getState = () => state

  const subscribe = (listener: Listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  const destroy = () => {
    listeners.clear()
  }

  // Initialize state
  state = stateCreator(setState)

  return {
    getState,
    setState,
    subscribe,
    destroy,
  }
}
