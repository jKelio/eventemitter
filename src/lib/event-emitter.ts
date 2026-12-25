import type { EmitterSubject } from './emitter-subject.js';
import { EventObserver } from './event-observer.js';
import { createName } from './utils.js';

export class EventEmitter<T> {
  private subjects: EmitterSubject<T>;

  constructor() {
    this.subjects = {};
  }

  private getOrCreate(fnName: string): EventObserver<T> {
    return (this.subjects[fnName] ??= new EventObserver<T>());
  }

  public subscribe(name: string, handler: T): void {
    this.getOrCreate(createName(name)).subscribe(handler);
  }

  public unsubscribe(name: string, handler: T): void {
    this.getOrCreate(createName(name)).unsubscribe(handler);
  }

  public unsubscribeAll(name: string = ''): void {
    if (!name.length) this.subjects = {};
    this.getOrCreate(createName(name)).unsubscribeAll();
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public emit(name: string, ...args: unknown[]): Promise<any> {
    return this.getOrCreate(createName(name)).emit(...args);
  }
}
