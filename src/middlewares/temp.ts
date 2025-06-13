import type { Middleware, StoreApi } from '../types/store'

export function applyMiddleware<T>(store: StoreApi<T>, middlewares: Middleware<T>[]): StoreApi<T> {
  return middlewares.reduce((store, middleware) => middleware(store), store)
}

// Example logging middleware
export const loggingMiddleware: Middleware<any> = (store) => {
  const originalSetState = store.setState

  return {
    ...store,
    setState: (...args) => {
      const previousState = store.getState()
      originalSetState.apply(store, args)
      const nextState = store.getState()
      console.log('Previous State:', previousState)
      console.log('Next State:', nextState)
    },
  }
}

// Storage interface to abstract storage mechanism
interface StorageApi {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

const createDefaultStorage = (): StorageApi => ({
  getItem: () => null,
  setItem: () => {},
})

const getDefaultStorage = (): StorageApi => {
  if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
    return globalThis.localStorage
  }
  return createDefaultStorage()
}

// Example persistence middleware
export const persistMiddleware = <T>(
  key: string,
  storage: StorageApi = getDefaultStorage()
): Middleware<T> => {
  return (store) => {
    // Load initial state from storage
    try {
      const savedState = storage.getItem(key)
      if (savedState) {
        store.setState(JSON.parse(savedState))
      }
    } catch (e) {
      console.error('Error loading persisted state:', e)
    }

    // Subscribe to changes and save to storage
    store.subscribe((state) => {
      try {
        storage.setItem(key, JSON.stringify(state))
      } catch (e) {
        console.error('Error persisting state:', e)
      }
    })

    return store
  }
}
