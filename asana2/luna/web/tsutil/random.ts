import * as Hash from "luna/web/tsutil/hash";
export function integer(attrs: {
    min: number;
    max: number;
}): number {
    const min = Math.ceil(attrs.min);
    const max = Math.floor(attrs.max);
    return Math.floor(Math.random() * (max - min)) + min;
}
export function id(randomValues?: Uint32Array): string {
    const leftPadZeros = (padString: string, length: number): string => {
        let str = padString;
        while (str.length < length) {
            str = "0" + str;
        }
        return str;
    };
    if (!randomValues) {
        randomValues = new Uint32Array(4);
        window.crypto.getRandomValues(randomValues);
    }
    const randomNumbers = new Array(4);
    randomValues.forEach((value, index, array) => (randomNumbers[index] = Number(value)));
    return randomNumbers.map((n: number) => leftPadZeros(n.toString(16), 8)).join("");
}
export function float(attrs: {
    min: number;
    max: number;
}): number {
    return Math.random() * (attrs.max - attrs.min) + attrs.min;
}
export function bool(p: number): boolean {
    if (p <= 0) {
        return false;
    }
    if (p >= 1) {
        return true;
    }
    return Math.random() < p;
}
export const insecureMulberry32 = (seed: number) => {
    let a = seed;
    return (): number => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
};
export function insecureArraySort<T>({ array, seed = "", }: {
    array: Array<T>;
    seed?: string;
}): Array<T> {
    const random = insecureMulberry32(Hash.hash(seed));
    const indices = array.map((_, index) => ({ index, order: random() }));
    indices.sort((a, b) => a.order - b.order);
    return indices.map(index => array[index.index]!);
}
