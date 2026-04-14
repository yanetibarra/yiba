import { includes } from "luna/web/tsutil/lists";
export type TypeGuard<InputT, OutputT extends InputT> = (item: InputT) => item is OutputT;
export function isElementOf<T extends number>(list: readonly T[]): TypeGuard<number, T>;
export function isElementOf<T extends boolean>(list: readonly T[]): TypeGuard<boolean, T>;
export function isElementOf<T extends string>(list: readonly T[]): TypeGuard<string, T>;
export function isElementOf<T>(list: readonly T[]): TypeGuard<any, T> {
    return (item: any): item is T => includes(list, item);
}
export function isNotNull<T>(item: T | null): item is T {
    return item !== null;
}
