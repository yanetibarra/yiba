export type ArgTuple = [
] | [
    any
] | [
    any,
    any
] | [
    any,
    any,
    any
] | [
    any,
    any,
    any,
    any
];
export type FunctionOf<Args extends ArgTuple, Ret> = Args extends [
] ? () => Ret : Args extends [
    infer A
] ? (a: A) => Ret : Args extends [
    infer A2,
    infer B2
] ? (a: A2, b: B2) => Ret : Args extends [
    infer A3,
    infer B3,
    infer C3
] ? (a: A3, b: B3, c: C3) => Ret : Args extends [
    infer A4,
    infer B4,
    infer C4,
    infer D4
] ? (a: A4, b: B4, c: C4, d: D4) => Ret : never;
export function identity<T>(value: T): T {
    return value;
}
export type NoopFunction = (...args: any[]) => any;
export const noop: NoopFunction = (...args: any[]): any => {
    return undefined;
};
export function returnTrue(...args: any[]): boolean {
    return true;
}
export function returnFalse(...args: any[]): boolean {
    return false;
}
