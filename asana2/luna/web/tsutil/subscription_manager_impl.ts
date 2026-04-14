import type Releasable from "luna/web/tsutil/releasable";
import ReleasableImpl from "luna/web/tsutil/releasable_impl";
import type SubscriptionManager from "luna/web/tsutil/subscription_manager";
export default class SubscriptionManangerImpl<T> implements SubscriptionManager<T> {
    private _listeners: Record<string, (newValue: T) => void>;
    private _idCounter: number;
    private _currentValue: T;
    constructor(initialValue: T) {
        this._listeners = {};
        this._idCounter = 0;
        this._currentValue = initialValue;
    }
    requestSet(value: T): void {
        if (this._currentValue !== value) {
            this._currentValue = value;
            Object.keys(this._listeners).map(id => {
                const listener = this._listeners[id];
                if (listener) {
                    listener(this._currentValue);
                }
            });
        }
    }
    value(): T {
        return this._currentValue;
    }
    subscribe(listener: (newValue: T) => void): Releasable {
        const id = ++this._idCounter;
        this._listeners[id] = listener;
        listener(this._currentValue);
        return new ReleasableImpl(() => {
            delete this._listeners[id];
        });
    }
}
