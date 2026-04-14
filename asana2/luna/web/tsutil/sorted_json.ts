export default function sort(obj: unknown): string | undefined {
    return obj !== undefined ? _sort(obj, 0) : undefined;
}
function _sort(obj: any, depth: number): string | undefined {
    if (obj === null || typeof obj !== "object") {
        return JSON.stringify(obj ?? null);
    }
    if (depth > 100) {
        throw new Error("Recursion limit of 100 exceeded: cyclical object reference?");
    }
    const nextDepth = depth + 1;
    if (Array.isArray(obj)) {
        const arrayMembers = obj.map(elem => _sort(elem, nextDepth));
        return `[${arrayMembers.join(",")}]`;
    }
    const keys = Object.keys(obj).sort();
    const objMembers: string[] = [];
    for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        const v = obj[k];
        if (v === undefined) {
            continue;
        }
        objMembers.push(`${JSON.stringify(k)}:${_sort(v, nextDepth)}`);
    }
    return `{${objMembers.join(",")}}`;
}
