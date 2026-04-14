import * as Maybe from "luna/web/tsutil/maybe";
export function asImmutableValueObject<T extends {}>(obj: T): T {
    (obj as any).equals = (obj as any).equals ?? equalIfShallowEqual;
    (obj as any).hashCode = (obj as any).hashCode ?? hashCode;
    return obj;
}
function equalIfShallowEqual<T>(this: T, other: T | null | undefined): boolean {
    return shallowEqual(this, other);
}
function hashCode() {
    return 0;
}
export function checkShallowEqualityForProp(leftValue: any, rightValue: any): boolean {
    if (leftValue === rightValue || (Number.isNaN(leftValue) && Number.isNaN(rightValue))) {
        return true;
    }
    if (!leftValue || !rightValue) {
        return false;
    }
    if (Array.isArray(leftValue) && Array.isArray(rightValue)) {
        if (leftValue.length === 0 && rightValue.length === 0) {
            return true;
        }
    }
    if (typeof leftValue.valueOf === "function" && typeof rightValue.valueOf === "function") {
        leftValue = leftValue.valueOf();
        rightValue = rightValue.valueOf();
    }
    return typeof leftValue?.equals === "function" && typeof rightValue?.equals === "function"
        ? leftValue.equals(rightValue)
        : leftValue === rightValue || (Number.isNaN(leftValue) && Number.isNaN(rightValue));
}
function checkShallowEqualityForArray(left: unknown[], right: unknown[]): boolean {
    if (left.length !== right.length) {
        return false;
    }
    for (let i = 0; i < left.length; i++) {
        if (!checkShallowEqualityForProp(left[i], right[i])) {
            return false;
        }
    }
    return true;
}
function checkShallowEquality(left: object, right: object): boolean {
    if (Array.isArray(left) && Array.isArray(right)) {
        return checkShallowEqualityForArray(left, right);
    }
    const leftProperties = Object.keys(left);
    const rightProperties = Object.keys(right);
    if (leftProperties.length !== rightProperties.length) {
        return false;
    }
    let key: string;
    for (let i = leftProperties.length - 1; i >= 0; i--) {
        key = leftProperties[i]!;
        const leftValue = (left as Record<string, any>)[key];
        const rightValue = (right as Record<string, any>)[key];
        if (!checkShallowEqualityForProp(leftValue, rightValue)) {
            return false;
        }
    }
    return true;
}
export default function shallowEqual(left: {} | null | undefined, right: {} | null | undefined): boolean {
    if (left === right) {
        return true;
    }
    if (Maybe.isNone(left) || Maybe.isNone(right)) {
        return false;
    }
    return checkShallowEquality(left, right);
}
