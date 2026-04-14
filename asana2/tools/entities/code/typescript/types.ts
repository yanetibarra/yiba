export type AsanaGid = number & {
    readonly __brand: "AsanaGid";
};
export class EntityRegistry<K, T> {
    private _instances: Map<K, T> = new Map();
    register(key: K, instance: T): void {
        this._instances.set(key, instance);
    }
    get(key: K): T | undefined {
        return this._instances.get(key);
    }
    getAll(): Record<string, T> {
        const result: Record<string, T> = {};
        this._instances.forEach((value, key) => {
            result[String(key)] = value;
        });
        return result;
    }
    values(): T[] {
        return Array.from(this._instances.values());
    }
}
