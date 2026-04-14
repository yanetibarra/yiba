import { useEffectOnce } from "asana/web/ui/util/use_effect_once";
import React from "react";
export function useAutoFocus<T extends HTMLElement>(): React.Ref<T> {
    const ref = React.useRef<T>(null);
    useEffectOnce(() => {
        ref.current?.focus();
    });
    return ref;
}
