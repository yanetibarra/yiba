import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { Lifespan } from "asana/web/services/toast_service";
import type Releasable from "luna/web/tsutil/releasable";
import * as React from "react";
export interface UseToastAutoDismissOptions {
    lifespan: Lifespan;
    onTimeout: () => void;
    services: UiServiceSet;
}
export const useToastAutoDismiss = ({ lifespan, onTimeout, services, }: UseToastAutoDismissOptions): void => {
    const waitTimer = React.useRef<Releasable | null>(null);
    React.useEffect(() => {
        if (lifespan.type === "ms") {
            waitTimer.current = services.chronometer.timeout(() => {
                onTimeout();
                waitTimer.current = null;
            }, lifespan.duration);
        }
        const waitTimerRef = waitTimer.current;
        return () => {
            waitTimerRef?.release();
        };
    }, []);
};
export interface ToastNotificationProps {
    lifespan: Lifespan;
    render: () => React.ReactElement;
    onHide: () => void;
    services: UiServiceSet;
}
export const ToastAutoDismiss: React.FC<ToastNotificationProps> = ({ lifespan, render, onHide, services, }) => {
    useToastAutoDismiss({ lifespan, onTimeout: onHide, services });
    return render();
};
ToastAutoDismiss.displayName = "ToastAutoDismiss";
