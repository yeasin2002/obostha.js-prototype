// create.ts
import { createStore } from './store'
import { createUseStore } from './hooks'
import type { StateCreator, Store } from './types'

export function create<T>(stateCreator: StateCreator<T>) {
  const store = createStore(stateCreator)
  const useStore = createUseStore(store)

  // Attach store methods to the hook for advanced usage
  Object.assign(useStore, {
    getState: store.getState,
    setState: store.setState,
    subscribe: store.subscribe,
    destroy: store.destroy,
  })

  return useStore as typeof useStore & Store<T>
}
