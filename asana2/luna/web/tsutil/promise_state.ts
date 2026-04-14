export type Pending = {
    kind: "pending";
};
export const Pending: Pending = { kind: "pending" };
export type Fulfilled<T> = {
    kind: "fulfilled";
    value: T;
};
export function Fulfilled<T>(value: T): Fulfilled<T> {
    return { kind: "fulfilled", value };
}
export type Rejected = {
    kind: "rejected";
    reason: any;
};
export function Rejected(reason: any): Rejected {
    return { kind: "rejected", reason };
}
export type Settled<T> = Fulfilled<T> | Rejected;
export type Any<T> = Pending | Settled<T>;
export function isPending<T>(state: Any<T>): state is Pending {
    return state.kind === "pending";
}
export function isSettled<T>(state: Any<T>): state is Settled<T> {
    return !isPending(state);
}
export function isFulfilled<T>(state: Any<T>): state is Fulfilled<T> {
    return state.kind === "fulfilled";
}
export function isRejected<T>(state: Any<T>): state is Rejected {
    return state.kind === "rejected";
}
export function peekState<T>(promise: Promise<T>): Promise<Any<T>> {
    const pending = Symbol();
    return Promise.race<T | symbol>([promise, Promise.resolve(pending)]).then(value => {
        if (value === pending) {
            return Pending;
        }
        else {
            return Fulfilled(value as T);
        }
    }, reason => {
        return Rejected(reason);
    });
}
export function awaitState<T>(promise: Promise<T>): Promise<Settled<T>> {
    return promise.then(Fulfilled, Rejected);
}
