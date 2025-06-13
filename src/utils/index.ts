/**
 * Creates a selector that memoizes the result based on dependencies
 * @param selector The selector function
 * @returns Memoized selector
 */
export function createSelector<T, U>(selector: (state: T) => U) {
  let lastState: T | undefined
  let lastResult: U | undefined

  return (state: T): U => {
    if (!lastState || !Object.is(lastState, state)) {
      lastResult = selector(state)
      lastState = state
    }
    return lastResult as U
  }
}

/**
 * Combines multiple stores into one
 * @param stores Object containing multiple stores
 * @returns Combined store
 */
export function combineStores<T extends Record<string, any>>(stores: {
  [K in keyof T]: () => T[K]
}): () => T {
  return () => {
    const state: Partial<T> = {}
    for (const [key, store] of Object.entries(stores)) {
      state[key as keyof T] = store()
    }
    return state as T
  }
}

/**
 * Deep compares two values for equality
 * @param a First value
 * @param b Second value
 * @returns Whether the values are equal
 */
export function deepEqual(a: any, b: any): boolean {
  if (a === b) return true

  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) {
    return false
  }

  const keysA = Object.keys(a)
  const keysB = Object.keys(b)

  if (keysA.length !== keysB.length) return false

  for (const key of keysA) {
    if (!keysB.includes(key)) return false
    if (!deepEqual(a[key], b[key])) return false
  }

  return true
}
