// import { Dispatch, SetStateAction } from 'react'

export type Listener<T> = (state: T) => void

export type StateSelector<T, U> = (state: T) => U

export type SetState<T> = {
  (partial: T | Partial<T> | ((state: T) => T | Partial<T>)): void
}

export type GetState<T> = () => T

export type Subscribe<T> = (listener: Listener<T>) => () => void

export type StoreApi<T> = {
  getState: GetState<T>
  setState: SetState<T>
  subscribe: Subscribe<T>
}

export type CreateStore = <T>(initialState: T | (() => T)) => StoreApi<T>

export type Middleware<T> = (store: StoreApi<T>) => StoreApi<T>
