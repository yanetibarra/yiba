import * as React from "react";
type Ref<T> = React.MutableRefObject<T> | React.LegacyRef<T> | undefined;
export function useMergedRefs<T>(ref1: Ref<T>, ref2?: Ref<T>, ref3?: Ref<T>, ref4?: Ref<T>): React.RefCallback<T> {
    return React.useMemo(() => mergeRefs([ref1, ref2, ref3, ref4]), [ref1, ref2, ref3, ref4]);
}
export function mergeRefs<T = any>(refs: Array<Ref<T>>): React.RefCallback<T> {
    return value => {
        refs.forEach(ref => {
            if (ref === undefined) {
                return;
            }
            if (typeof ref === "function") {
                ref(value);
            }
            else if (ref !== null) {
                (ref as React.MutableRefObject<T | null>).current = value;
            }
        });
    };
}
