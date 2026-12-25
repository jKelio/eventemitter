import { EventObserver } from "./event-observer";

export interface EmitterSubject<T> {
    [event: string]: EventObserver<T>
}