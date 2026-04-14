import * as CryptoJS from "crypto-js";
export function hash(str: string): number {
    let hashValue = 5381;
    let i = str.length;
    while (i) {
        hashValue = combineHashesSigned(hashValue, str.charCodeAt(--i));
    }
    return toUnsigned(hashValue);
}
export function digest(str: string): string {
    return hash(str).toString(36);
}
export const combineHashes = (existingHash: number, newHash: number): number => {
    return toUnsigned(combineHashesSigned(existingHash, newHash));
};
function combineHashesSigned(hashValue: number, newHash: number): number {
    return (hashValue * 33) ^ newHash;
}
function toUnsigned(n: number): number {
    return n >>> 0;
}
export function sha256Hash(s: string): string {
    return CryptoJS.SHA256(s).toString(CryptoJS.enc.Base64);
}
