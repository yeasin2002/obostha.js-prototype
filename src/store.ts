import { useSyncExternalStore } from 'react'

type SetState<S> = (partial: Partial<S> | ((prev: S) => Partial<S>)) => void
type StateCreator<S> = (set: SetState<S>) => S

export function create<S>(stateCreator: StateCreator<S>) {
  let state: S
  const listeners = new Set<() => void>()

  const getState = () => state

  const setState: SetState<S> = (partial) => {
    const next =
      typeof partial === 'function'
        ? { ...state, ...partial(state as S) }
        : { ...state, ...partial }

    state = next as S
    listeners.forEach((listener) => listener())
  }

  const subscribe = (listener: () => void) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  // Initialize state
  state = stateCreator(setState)

  // Hook for components
  function useStore<Sel = S>(selector: (s: S) => Sel = (s) => s as unknown as Sel): Sel {
    return useSyncExternalStore(subscribe, () => selector(state))
  }

  return useStore
}
