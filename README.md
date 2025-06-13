# Obostha.js

A lightweight, simple, and type-safe state management library for React applications.

## Features

- 🎯 Simple and intuitive API
- 📦 Lightweight (< 1KB gzipped)
- 🔍 Full TypeScript support
- 🔄 Built-in middleware system
- 🎨 React hooks for easy integration
- 🚀 Selector pattern for optimized renders

## Installation

```bash
npm install obostha
# or
yarn add obostha
# or
bun add obostha
```

## Basic Usage

```typescript
import { createStore, useStore } from 'obostha';

// Create a store
const counterStore = createStore({ count: 0 });

// Use in components
function Counter() {
  const count = useStore(counterStore, state => state.count);
  const setCount = useStoreActions(counterStore);

  return (
    <button onClick={() => setCount(state => ({ count: state.count + 1 }))}>
      Count: {count}
    </button>
  );
}
```

## Advanced Features

### Selectors

```typescript
import { createSelector } from 'obostha';

const selectTodoCount = createSelector((state: TodoState) =>
  state.todos.length
);

function TodoCount() {
  const count = useStore(todoStore, selectTodoCount);
  return <div>Total todos: {count}</div>;
}
```

### Middleware

```typescript
import { applyMiddleware, loggingMiddleware } from 'obostha'

const store = applyMiddleware(createStore(initialState), [
  loggingMiddleware,
  persistMiddleware('my-store'),
])
```

## Examples

Check out the [examples](./examples) directory for more usage examples, including a full Todo application.

## API Reference

### `createStore<T>(initialState: T)`

Creates a new store with the given initial state.

### `useStore<T, U>(store: Store<T>, selector?: (state: T) => U)`

React hook to access store state. Optionally accepts a selector for derived state.

### `useStoreActions<T>(store: Store<T>)`

React hook to get a function that updates store state.

### `applyMiddleware<T>(store: Store<T>, middlewares: Middleware<T>[])`

Applies middleware to a store.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT © [Your Name]
