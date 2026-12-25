import { EventSubject } from "./event-subject";

export class EventObserver<T> implements EventSubject<T> {
  private observables: T[] = [];

  public subscribe(fn: T): void {
    this.observables.push(fn);
  }

  public unsubscribe(fn: T): void {
    this.observables = this.observables.filter((observable) => observable !== fn);
  }

  public unsubscribeAll(): void {
    this.observables = [];
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public emit(...args: unknown[]): Promise<any> {
    const observedValues: Promise<unknown>[] = [];
    try {
      this.observables.forEach((observable) => {
        observedValues.push(
          Promise.resolve(
            observable instanceof Function ? observable(...args) : observable,
          ),
        );
      });
    } catch (error) {
      observedValues.push(Promise.reject(error));
    }
    return Promise.all(observedValues);
  }
}
