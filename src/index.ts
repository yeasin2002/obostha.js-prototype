// Minimal state management library with React binding using useSyncExternalStore
import { useSyncExternalStore } from 'react'

// Store type definitions
export type StateCreator<T> = (set: (fn: (state: T) => T | T) => void) => T

export function create<T>(initializer: StateCreator<T>) {
  let state = initializer(set)
  const listeners = new Set<() => void>()

  function set(update: ((state: T) => T) | T) {
    const nextState = typeof update === 'function' ? (update as (state: T) => T)(state) : update
    if (nextState !== state) {
      state = nextState
      listeners.forEach((l) => l())
    }
  }

  function get() {
    return state
  }

  function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  function useStore<U>(selector: (state: T) => U): U {
    return useSyncExternalStore(subscribe, () => selector(get()))
  }

  // The store function is both a hook and a getter
  function store<U>(selector: (state: T) => U): U {
    return useStore(selector)
  }
  store.getState = get
  store.setState = set
  store.subscribe = subscribe

  return store as typeof store & {
    getState: typeof get
    setState: typeof set
    subscribe: typeof subscribe
  }
}

// Usage example (remove or comment out in production):
// const useBearStore = create((set) => ({
//   bears: 0,
//   increasePopulation: () => set((state) => ({ ...state, bears: state.bears + 1 })),
//   removeAllBears: () => set((state) => ({ ...state, bears: 0 })),
// }));
//
// function Counter() {
//   const bears = useBearStore((s) => s.bears);
//   const increase = useBearStore((s) => s.increasePopulation);
//   const reset = useBearStore((s) => s.removeAllBears);
//   return (
//     <>
//       <div>Bears: {bears}</div>
//       <button onClick={increase}>Add One</button>
//       <button onClick={reset}>Reset</button>
//     </>
//   );
// }
