import * as Assert from "assert";
import * as Functions from "luna/web/tsutil/functions";
import type { LiteralType } from "luna/web/tsutil/primitives";
export const find = <T>(list: T[], predicate: (x: T) => boolean): T | null => {
    const index = list.findIndex(predicate);
    return index !== -1 ? list[index] : null;
};
export const indexOf = <T extends {}>(list: readonly T[], element: T, mapping: (element: T) => {} = Functions.identity): number | null => {
    const value = mapping(element);
    const index = list.findIndex(x => mapping(x) === value);
    return index !== -1 ? index : null;
};
export function includes<SuperType, SubType extends SuperType>(list: readonly LiteralType<SubType>[], item: SuperType): item is SubType;
export function includes<T>(list: readonly T[], element: T, mapping?: (element: T) => {}): boolean;
export function includes<T extends {}>(list: readonly T[], element: T, mapping: (element: T) => {} = Functions.identity): boolean {
    return indexOf(list, element, mapping) !== null;
}
export const includesAll = <T extends {}>(list: readonly T[], sublist: readonly T[], mapping: (element: T) => {} = Functions.identity): boolean => {
    return sublist.every(sub_element => includes(list, sub_element, mapping));
};
export type NonEmptyList<T> = [
    T,
    ...T[]
];
export function isNonEmptyList<T>(list: T[]): list is NonEmptyList<T> {
    return list.length > 0;
}
export const uniq = <T>(list: T[]): T[] => {
    return Array.from(new Set(list));
};
export const uniqByKey = <T>(list: T[], key: (item: T) => string): T[] => {
    const seenKeys: Record<string, boolean> = {};
    return list.filter(item => {
        const k = key(item);
        if (seenKeys[k]) {
            return false;
        }
        else {
            seenKeys[k] = true;
            return true;
        }
    });
};
export const uniqueValue = <T>(array: T[], equalsFn: (a: T, b: T) => boolean = (a: T, b: T) => a === b): T | null => {
    if (array.length === 0 || array.some(el => !equalsFn(el, array[0]!))) {
        return null;
    }
    else {
        return array[0];
    }
};
type SortByKeyFn<T> = ((item: T & {}) => string) | ((item: T & {}) => number) | ((item: T & {}) => string[]) | ((item: T & {}) => number[]);
export type SortByKeyFnsWithOrders<T> = {
    keyFn: SortByKeyFn<T>;
    isAscending: boolean;
}[];
export const sortByKeyWithOrder = <T extends {}>(list: T[], ...keyFns: SortByKeyFnsWithOrders<T>): T[] => list
    .map((val, i) => ({ val, i }))
    .sort((a, b) => {
    for (const { keyFn, isAscending } of keyFns) {
        const result = isAscending
            ? _compare(keyFn(a.val), keyFn(b.val))
            : _compare(keyFn(b.val), keyFn(a.val));
        if (result !== 0) {
            return result;
        }
    }
    return a.i - b.i;
})
    .map(elem => elem.val);
export type SortByKeyFns<T> = SortByKeyFn<T>[];
export const sortByKey = <T extends {}>(list: T[], ...keyFns: SortByKeyFns<T>): T[] => sortByKeyWithOrder(list, ...keyFns.map(keyFn => ({ keyFn, isAscending: true })));
function _compare(a: any | any[], b: any | any[]): number {
    if (Array.isArray(a) !== Array.isArray(b)) {
        throw new Error("Tried comparing an array with a non-array");
    }
    if (Array.isArray(a) && Array.isArray(b)) {
        return _compareArrays(a, b);
    }
    return a < b ? -1 : a > b ? 1 : 0;
}
function _compareArrays(a: any[], b: any[]): number {
    const minLength = Math.min(a.length, b.length);
    for (let i = 0; i < minLength; i++) {
        const res = _compare(a[i], b[i]);
        if (res) {
            return res;
        }
    }
    return a.length < b.length ? -1 : a.length > b.length ? 1 : 0;
}
export const groupBy = <T>(list: T[], group: (element: T) => string, defaultKeys: string[] = []): Record<string, T[]> => {
    const groupedList: Record<string, T[]> = {};
    defaultKeys.forEach(key => (groupedList[key] = []));
    list.forEach((element: T) => {
        const key = group(element);
        if (groupedList[key]) {
            groupedList[key]!.push(element);
        }
        else {
            groupedList[key] = [element];
        }
    });
    return groupedList;
};
export const uniqGroupBy = <T>(list: T[], group: (element: T) => string): Record<string, T> => {
    const grouped: Record<string, T> = {};
    list.forEach((element: T) => {
        const key = group(element);
        if (grouped[key] === undefined) {
            grouped[key] = element;
        }
    });
    return grouped;
};
export interface Group<T, U> {
    groupKey: U;
    elements: T[];
}
export const groupConsecutiveItems = <T, U>(list: T[], getGroupKey: (item: T) => U, groupKeysEqual: (a: U, b: U) => boolean = (a, b) => a === b): Group<T, U>[] => {
    const groups: Group<T, U>[] = [];
    for (const item of list) {
        const groupKey = getGroupKey(item);
        const lastGroup = groups[groups.length - 1];
        if (lastGroup && groupKeysEqual(groupKey, lastGroup.groupKey)) {
            lastGroup.elements.push(item);
        }
        else {
            groups.push({ groupKey, elements: [item] });
        }
    }
    return groups;
};
export const intersect = <T>(list1: readonly T[], list2: readonly T[]): T[] => {
    return list1.filter(obj => {
        return list2.indexOf(obj) !== -1;
    });
};
export function difference<T, U>(list1: readonly LiteralType<T>[], list2: readonly LiteralType<U>[]): Exclude<T, U>[];
export function difference<T>(list1: readonly T[], list2: readonly T[]): T[];
export function difference<T>(list1: readonly T[], list2: readonly T[]): T[] {
    return list1.filter(obj => !includes(list2, obj));
}
export const range = (n: number): number[] => {
    Assert.ok(n >= 0, "Range only accepts positive integers as input, given " + n);
    const results: number[] = [];
    for (let i = 0; i < n; i++) {
        results.push(i);
    }
    return results;
};
export const rangeStep = (start: number, end: number, step: number): number[] => {
    Assert.ok(start <= end, "End must be greater than or equal to start");
    Assert.ok(step > 0, "Step must be positive");
    const results: number[] = [];
    for (let i = start; i < end; i += step) {
        results.push(i);
    }
    return results;
};
export const insert = <T>(list: T[], index: number, element: T): T[] => {
    return index >= 0 ? [...list.slice(0, index), element, ...list.slice(index)] : list;
};
export const remove = <T extends {}>(list: T[], element: T, mapping: (element: T) => {} = Functions.identity): T[] => {
    const value = mapping(element);
    return includes(list, element, mapping) ? list.filter(i => mapping(i) !== value) : list;
};
export const move = <T extends {}>(list: T[], index: number, element: T, mapping: (element: T) => {} = Functions.identity): T[] => {
    return list[index] && mapping(list[index]!) === mapping(element)
        ? list
        : insert(remove(list, element, mapping), index, element);
};
export const reorder = <T>(list: T[], oldIndex: number, newIndex: number): T[] => insert(removeAt(list, oldIndex), newIndex, list[oldIndex]);
export const removeAt = <T>(list: T[], index: number): T[] => list.slice(0, index).concat(list.slice(index + 1));
export const equals = <T extends {}>(list1: readonly T[], list2: readonly T[], mapping: (item: T) => {} = Functions.identity): boolean => {
    if (list1 === list2) {
        return true;
    }
    if (list1.length !== list2.length) {
        return false;
    }
    return list1.every((val: T, index: number) => mapping(val) === mapping(list2[index]!));
};
export const compact = <T>(list: T[]): T[] => {
    return list.filter(item => !!item);
};
export const flatMap = <T, U>(list: T[], f: (value: T, index: number, array: T[]) => U[]): U[] => list.map(f).flat();
export const fillConstant = <T>(length: number, value: T): T[] => fill(length, _ => value);
export const fill = <T>(length: number, generator: (index: number) => T): T[] => {
    const results: T[] = [];
    for (let i = 0; i < length; i++) {
        results.push(generator(i));
    }
    return results;
};
export const repeat = <T>(list: T[], n: number): T[] => range(n)
    .map(_ => list)
    .flat();
export const zip = <T, U>(list1: T[], list2: U[]): [
    T,
    U
][] => fill(Math.min(list1.length, list2.length), i => [list1[i], list2[i]] as [
    T,
    U
]);
export const zipThree = <T, U, V>(list1: T[], list2: U[], list3: V[]): [
    T,
    U,
    V
][] => fill(Math.min(list1.length, list2.length, list3.length), i => [list1[i], list2[i], list3[i]] as [
    T,
    U,
    V
]);
export const zipAll = <T, U>(list1: T[], list2: U[]): [
    T | null,
    U | null
][] => fill(Math.max(list1.length, list2.length), i => [list1[i] ?? null, list2[i] ?? null] as [
    T,
    U
]);
type PairedBy<A, B> = Array<[
    A | null,
    B | null
]>;
export const pairBy = <A, B>(as: Array<A>, aFn: (a: A) => string, bs: Array<B>, bFn: (b: B) => string): PairedBy<A, B> => {
    const as_by_key: Record<string, Array<A>> = groupBy(as, aFn);
    const bs_by_key: Record<string, Array<B>> = groupBy(bs, bFn);
    const a_clusters: Array<Array<A>> = Object.values(as_by_key);
    const paired_as: PairedBy<A, B> = flatMap(a_clusters, a_cluster => {
        const corresponding_bs = bs_by_key[aFn(a_cluster[0] as A)];
        return zipAll(a_cluster, corresponding_bs ?? []);
    });
    const unpaired_bs: PairedBy<A, B> = bs.filter(b => !as_by_key[bFn(b)]).map(b => [null, b]);
    return paired_as.concat(unpaired_bs);
};
export const filter = <T, U extends T>(list: T[], typeguard: (x: T) => x is U): U[] => list.flatMap(item => (typeguard(item) ? [item] : []));
export const filterInPlace = <T>(list: T[], predicate: (item: T) => boolean): void => {
    let index = 0;
    for (let i = 0; i < list.length; i++) {
        if (predicate(list[i])) {
            list[index] = list[i];
            index++;
        }
    }
    list.length = index;
};
export const readonlyFilter = <T, U extends T>(list: readonly T[], typeguard: (x: T) => x is U): readonly U[] => list.flatMap(item => (typeguard(item) ? [item] : []));
export const allType = <T, U extends T>(list: T[], typeguard: (x: T) => x is U): list is U[] => {
    return list.every(typeguard);
};
export function addDivider<T>(divider: T, ...arrays: T[][]): T[] {
    const result: T[] = [];
    let first = true;
    for (const array of arrays) {
        if (!first && result.length && array.length) {
            result.push(divider);
        }
        result.push(...array);
        first = false;
    }
    return result;
}
export function chunk<T>(list: readonly T[], size: number): T[][] {
    const { length } = list;
    if (length === 0 || size < 1) {
        return [];
    }
    let index = 0;
    let r = 0;
    const result = new Array(Math.ceil(length / size));
    while (index < length) {
        result[r++] = list.slice(index, (index += size));
    }
    return result;
}
export function splitAt<T>(list: T[], index: number): [
    T[],
    T[]
] {
    return [list.slice(0, index), list.slice(index)];
}
export function partition<T>(list: T[], predicate: (t: T) => boolean): [
    T[],
    T[]
] {
    const match = [];
    const unmatch = [];
    for (const item of list) {
        if (predicate(item)) {
            match.push(item);
        }
        else {
            unmatch.push(item);
        }
    }
    return [match, unmatch];
}
export function product<A, B>(as: A[], bs: B[]): Array<[
    A,
    B
]> {
    return flatMap(as, a => bs.map(b => [a, b]));
}
export const clusterBy = <A, B>(vals: Array<[
    A,
    B
]>, fn: (v: A) => string): Array<[
    A,
    Array<B>
]> => {
    const groups: Array<Array<[
        A,
        B
    ]>> = Object.values(groupBy(vals, val => fn(val[0])));
    return groups.map((vs: Array<[
        A,
        B
    ]>) => {
        return [vs[0][0], vs.map(([_a, b]: [
                A,
                B
            ]) => b)];
    });
};
export const cluster = <A extends string, B>(vals: Array<[
    A,
    B
]>): Array<[
    A,
    Array<B>
]> => {
    return clusterBy(vals, a => a);
};
