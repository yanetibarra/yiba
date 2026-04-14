import type Releasable from "luna/web/tsutil/releasable";
interface SubscriptionManager<T> {
    subscribe(listener: (newValue: T) => void): Releasable;
    value(): T;
}
export type { SubscriptionManager as default };
