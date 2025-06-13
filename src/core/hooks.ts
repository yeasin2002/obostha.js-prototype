import { useCallback, useEffect, useRef, useState } from 'react'
import type { StateSelector, StoreApi } from '../types/store'

export function useStore<T, U = T>(
  store: StoreApi<T>,
  selector: StateSelector<T, U> = (state: T) => state as unknown as U
) {
  const [state, setState] = useState(() => selector(store.getState()))
  const selectorRef = useRef(selector)
  selectorRef.current = selector

  useEffect(() => {
    const unsubscribe = store.subscribe((newState) => {
      setState(selectorRef.current(newState))
    })

    return unsubscribe
  }, [store])

  return state
}

export function useStoreActions<T>(store: StoreApi<T>) {
  return useCallback(
    (action: (state: T) => Partial<T> | T) => {
      store.setState(action)
    },
    [store]
  )
}
