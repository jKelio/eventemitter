# Event Emitter

A small, typed event emitter for TypeScript and JavaScript without runtime dependencies.

## Installation

```sh
npm install @jkelio/event-emitter
```

## Usage

```ts
import { EventEmitter } from '@jkelio/event-emitter';

type Handler = (name: string) => string;

const emitter = new EventEmitter<Handler>();
const greet: Handler = (name) => `Hello ${name}`;

emitter.subscribe('greet', greet);

// Resolves with the return values of all handlers
await emitter.emit('greet', 'World'); // ['Hello World']

emitter.unsubscribe('greet', greet); // remove a single handler
emitter.unsubscribeAll('greet'); // remove all handlers of one event
emitter.unsubscribeAll(); // remove all handlers of all events
```

CommonJS works as well:

```js
const { EventEmitter } = require('@jkelio/event-emitter');
```

## Development

```sh
npm test
npm run lint
npm run typecheck
npm run build
```
