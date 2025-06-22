// hook.ts
import { useSyncExternalStore } from 'react'
import type { Selector, Store } from './types'

export function createUseStore<T>(store: Store<T>) {
  function useStore(): T
  function useStore<U>(selector: Selector<T, U>): U
  function useStore<U>(selector?: Selector<T, U>): T | U {
    if (selector) {
      return useSyncExternalStore(
        store.subscribe,
        () => selector(store.getState()),
        () => selector(store.getState())
      )
    } else {
      return useSyncExternalStore(store.subscribe, store.getState, store.getState)
    }
  }

  return useStore
}
