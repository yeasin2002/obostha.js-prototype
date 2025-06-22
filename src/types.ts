// types.ts
export type Listener = () => void

export type SetState<T> = (partial: T | Partial<T> | ((state: T) => T | Partial<T>)) => void

export type StateCreator<T> = (set: SetState<T>) => T

export type Selector<T, U> = (state: T) => U

export interface Store<T> {
  getState: () => T
  setState: SetState<T>
  subscribe: (listener: Listener) => () => void
  destroy: () => void
}
