export type Maybe<U> = U | null | undefined;
export type T<U> = Maybe<U>;
export const isSome = <U>(m: U): m is NonNullable<U> => {
    return typeof m !== "undefined" && m !== null;
};
export const isNone = <U>(m: U | null | undefined): m is null | undefined => {
    return !isSome(m);
};
export function map<U, V>(m: NonNullable<U> | null, f: (value: NonNullable<U>) => V): V | null;
export function map<U, V>(m: NonNullable<U> | undefined, f: (value: NonNullable<U>) => V): V | undefined;
export function map<U, V>(m: U | null | undefined, f: (value: NonNullable<U>) => V): V | null | undefined;
export function map<U, V>(m: U | null | undefined, f: (value: NonNullable<U>) => V): V | null | undefined {
    return isSome(m) ? f(m) : (m as null | undefined);
}
export const mapOrElse = <U, V>(m: U, f: (value: NonNullable<U>) => V, defaultValue: V | (() => V)): V => {
    return isSome(m) ? f(m) : defaultValue instanceof Function ? defaultValue() : defaultValue;
};
export const mapOrNull = <U, V>(m: U, f: (value: NonNullable<U>) => V): V | null => {
    return isSome(m) ? f(m) : null;
};
export const valueOrThrow = <U>(m: U, errorMessage: string): NonNullable<U> => {
    if (isSome(m)) {
        return m;
    }
    throw new Error(errorMessage);
};
export const equals = <U>(m1: U, m2: U, equalityFunc: (v1: NonNullable<U>, v2: NonNullable<U>) => boolean = (v1, v2) => v1 === v2): boolean => {
    return (isNone(m1) && isNone(m2)) || (isSome(m1) && isSome(m2) && equalityFunc(m1, m2));
};
