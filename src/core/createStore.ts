import type { CreateStore, Listener, StoreApi } from '../types/store'

export const createStore: CreateStore = <T>(initialState: T | (() => T)) => {
  let state = typeof initialState === 'function' ? (initialState as () => T)() : initialState
  const listeners = new Set<Listener<T>>()

  const getState: StoreApi<T>['getState'] = () => state

  const setState: StoreApi<T>['setState'] = (partial) => {
    const nextState = typeof partial === 'function' ? (partial as (state: T) => T)(state) : partial

    if (!Object.is(nextState, state)) {
      const previousState = state
      state = { ...state, ...nextState }
      listeners.forEach((listener) => listener(state))
    }
  }

  const subscribe: StoreApi<T>['subscribe'] = (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  return {
    getState,
    setState,
    subscribe,
  }
}
