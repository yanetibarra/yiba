export function concatenateIds(arg: Record<string, boolean | string | undefined | null> | string | undefined | null, ...extraIds: (string | undefined)[]): string {
    let id = "";
    if (typeof arg === "object") {
        for (const name in arg) {
            if (arg.hasOwnProperty(name) && arg[name]) {
                id += " " + name;
            }
        }
    }
    else if (arg) {
        id = " " + arg;
    }
    let i: number;
    for (i = 0; i < extraIds.length; ++i) {
        if (extraIds[i]) {
            id += " " + extraIds[i];
        }
    }
    return id.substr(1);
}
