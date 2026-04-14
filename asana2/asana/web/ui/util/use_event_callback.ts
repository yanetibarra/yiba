import type CoreServiceSet from "asana/web/service_sets/core_service_set";
import { useCallback, useRef, useLayoutEffect } from "react";
export function useEventCallback<Args extends unknown[], R>(fn: (...args: Args) => R, { services, name, }: {
    services: CoreServiceSet;
    name: `${string}.${string}`;
}): (...args: Args) => R {
    const ref = useRef<typeof fn>((...args: Args): R => {
        const error = new Error("useEventCallback callback called before first layout effect. This may cause reactivity issues.");
        services.errorNotification.recordWarning(error.message, {
            error,
            metadata: {
                eventCallbackName: name,
            },
        });
        return fn(...args);
    });
    useLayoutEffect(() => {
        ref.current = fn;
    }, [fn]);
    return useCallback((...args: Args) => ref.current(...args), [ref]);
}
