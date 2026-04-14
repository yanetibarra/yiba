import { hasOwn } from "asana/web/ui/util/has_own";
type ClassSet = Record<string, boolean | null | undefined>;
type ClassArg = ClassSet | string | boolean | null | undefined;
function classNames(...args: ClassArg[]): string {
    let className = "";
    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        if (arg && typeof arg === "string") {
            if (className) {
                className += " ";
            }
            className += arg;
        }
        else if (arg && typeof arg === "object") {
            for (const name in arg) {
                if (hasOwn(arg, name) && arg[name]) {
                    if (className) {
                        className += " ";
                    }
                    className += name;
                }
            }
        }
    }
    return className;
}
export { classNames as default };
export { classNames as cx };
