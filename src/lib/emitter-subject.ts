import type { EventObserver } from './event-observer.js';

export interface EmitterSubject<T> {
  [event: string]: EventObserver<T>;
}
