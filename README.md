# Minimal Store

A lightweight, type-safe React state management library built with `useSyncExternalStore`. Zero dependencies, minimal API, maximum performance.

## Features

- 🚀 **Minimal API** - Simple and intuitive
- 📦 **Zero Dependencies** - Only peer dependency on React 18+
- 🔒 **Type Safe** - Built with TypeScript
- ⚡ **Performance** - Uses React 18's `useSyncExternalStore`
- 🎯 **Selective Updates** - Only re-renders when selected state changes
- 🔧 **Extensible** - Ready for middleware and plugins

## Installation

```bash
npm install minimal-store
# or
yarn add minimal-store
# or
pnpm add minimal-store
```

## Quick Start

```tsx
import { create } from 'minimal-store'

// Create a store
const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}))

// Use in components
function Counter() {
  const count = useCounterStore((state) => state.count)
  const { increment, decrement, reset } = useCounterStore()

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}
```

## Documentation

### API Reference

#### `create(stateCreator)`

Creates a store with the given state creator function.

```tsx
const useStore = create<State>((set) => ({
  // Initial state and actions
}))
```

**Parameters:**

- `stateCreator`: Function that receives `set` and returns initial state

**Returns:**

- Hook function with store methods attached

#### `set(partial)`

Updates the store state.

```tsx
// Object update
set({ count: 1 })

// Function update
set((state) => ({ count: state.count + 1 }))

// Partial update
set((state) => ({ count: state.count + 1 })) // other properties preserved
```

### Usage Patterns

#### Selecting State

```tsx
// Select specific property
const count = useStore((state) => state.count)

// Select multiple properties
const { count, name } = useStore((state) => ({
  count: state.count,
  name: state.name,
}))

// Use entire state
const state = useStore()
```

#### External Access

```tsx
// Get current state
const currentState = useStore.getState()

// Subscribe to changes
const unsubscribe = useStore.subscribe(() => {
  console.log('State changed:', useStore.getState())
})

// Update from outside React
useStore.setState({ count: 10 })
```

#### TypeScript Support

```tsx
interface CounterState {
  count: number
  increment: () => void
  decrement: () => void
}

const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}))
```

## Requirements

- React 18.0.0 or higher
- TypeScript 4.5.0 or higher (optional)

## License

MIT

## Contributing

Contributions are welcome! Please read our contributing guidelines and submit pull requests to our repository.

---

Built with ❤️ for the React community
