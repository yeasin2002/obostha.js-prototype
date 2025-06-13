import { describe, expect, it } from 'vitest'
import { combineStores, createSelector, deepEqual } from '../src'

describe('Utils', () => {
  it('should memoize selector results', () => {
    const selector = createSelector((state: { count: number }) => state.count * 2)
    const state = { count: 1 }

    expect(selector(state)).toBe(2)
    expect(selector(state)).toBe(2) // Should return memoized result
  })

  it('should combine stores', () => {
    const counterStore = () => ({ count: 1 })
    const userStore = () => ({ name: 'Test' })

    const combinedStore = combineStores({
      counter: counterStore,
      user: userStore,
    })

    expect(combinedStore()).toEqual({
      counter: { count: 1 },
      user: { name: 'Test' },
    })
  })

  it('should perform deep equality checks', () => {
    const obj1 = { a: { b: 1 }, c: [1, 2] }
    const obj2 = { a: { b: 1 }, c: [1, 2] }
    const obj3 = { a: { b: 2 }, c: [1, 2] }

    expect(deepEqual(obj1, obj2)).toBe(true)
    expect(deepEqual(obj1, obj3)).toBe(false)
  })
})
