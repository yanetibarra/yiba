export interface Iterator<T, U, K extends string = string> {
    (value: T, key: K, mapObj: Record<K, T>): U;
}
export interface Reducer<T, K> {
    (previousValue: K, value: T, key: string, mapObj: Record<string, T>): K;
}
export function getOrCreate<T>(mapObj: Record<string, T>, key: string, defaultValue: () => T): T {
    let v = mapObj[key];
    if (v === undefined) {
        v = defaultValue();
        mapObj[key] = v;
    }
    return v;
}
export function someValues<T>(mapObj: Record<string, T>): Array<NonNullable<T>> {
    return Object.keys(mapObj)
        .map(key => mapObj[key])
        .filter(m => typeof m !== "undefined" && m !== null);
}
export function isEmpty<T>(mapObj: Record<string, T>): boolean {
    return Object.keys(mapObj).length === 0;
}
export function forEach<T>(mapObj: Record<string, T>, iterator: Iterator<T, any>): void {
    for (const [key, val] of Object.entries(mapObj)) {
        iterator(val, key, mapObj);
    }
}
export function every<T>(mapObj: Record<string, T>, filterFn: Iterator<T, boolean>): boolean {
    let everyMatch = true;
    forEach(mapObj, (value, key, map2) => {
        everyMatch = everyMatch && filterFn(value, key, map2);
    });
    return everyMatch;
}
export function some<T>(mapObj: Record<string, T>, filterFn: Iterator<T, boolean>): boolean {
    let someMatch = false;
    forEach(mapObj, (value, key, map2) => {
        someMatch = someMatch || filterFn(value, key, map2);
    });
    return someMatch;
}
export function filter<T, U extends T>(mapObj: Record<string, T>, filterFn: (value: T, key: string, mapObj: Record<string, T>) => value is U): Record<string, U>;
export function filter<T>(mapObj: Record<string, T>, filterFn: Iterator<T, boolean>): Record<string, T>;
export function filter<T>(mapObj: Record<string, T>, filterFn: Iterator<T, boolean>): Record<string, T> {
    const filteredMap: Record<string, T> = {};
    forEach(mapObj, (value, key, map2) => {
        if (filterFn(value, key, map2)) {
            filteredMap[key] = value;
        }
    });
    return filteredMap;
}
export function map<KS extends string, T, U>(mapObj: Record<KS, T>, transform: Iterator<T, U, KS>): Record<KS, U>;
export function map<T, K>(mapObj: Record<string, T>, transform: Iterator<T, K>): Record<string, K>;
export function map<T, K>(mapObj: Record<string, T>, transform: Iterator<T, K>): Record<string, K> {
    const transformedMap = {} as Record<string, K>;
    forEach(mapObj, (value, key, map2) => {
        transformedMap[key] = transform(value, key, map2);
    });
    return transformedMap;
}
export function fold<T>(mapObj: Record<string, T>, reducer: Reducer<T, T>): T | null {
    let result: T | null = null;
    forEach(mapObj, (value, key, map2) => {
        if (result === null) {
            result = value;
        }
        else {
            result = reducer(result, value, key, map2);
        }
    });
    return result;
}
export function reduce<T, K>(mapObj: Record<string, T>, reducer: Reducer<T, K>, initialValue: K): K {
    let result: K = initialValue;
    forEach(mapObj, (value, key, map2) => {
        result = reducer(result, value, key, map2);
    });
    return result;
}
