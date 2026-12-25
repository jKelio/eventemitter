export interface EventSubject<T> {
  subscribe(fn: T): void;

  unsubscribe(fn: T): void;

  unsubscribeAll(): void;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  emit(...args: unknown[]): Promise<any>;
}
