import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import React from "react";
export const TIMEOUT_DURATION_MS = 3000;
export type TimeoutOnClickInjectedProps = {
    wasRecentlyClicked: boolean;
    setRecentlyClicked: () => void;
    ref?: React.Ref<HTMLElement>;
};
export interface TimeoutOnClickProps {
    render: (injectedProps: TimeoutOnClickInjectedProps) => React.ReactElement;
    services: UiServiceSet;
}
export const TimeoutOnClick: React.FC<TimeoutOnClickProps> = ({ render, services }) => {
    const { wasRecentlyClicked, setRecentlyClicked, ref } = useTimeoutOnClick(services);
    return render({ wasRecentlyClicked, setRecentlyClicked, ref });
};
TimeoutOnClick.displayName = "TimeoutOnClick";
export const useTimeoutOnClick = (services: UiServiceSet): {
    wasRecentlyClicked: boolean;
    setRecentlyClicked: () => void;
    ref: React.MutableRefObject<HTMLElement | null>;
} => {
    const [wasRecentlyClicked, setWasRecentlyClicked] = React.useState<boolean>(false);
    const elementRef = React.useRef<HTMLElement | null>(null);
    const _setRecentlyClicked = React.useCallback((): void => {
        if (elementRef.current) {
            elementRef.current.focus();
        }
        setWasRecentlyClicked(true);
    }, [setWasRecentlyClicked]);
    React.useEffect(() => {
        if (!wasRecentlyClicked) {
            return;
        }
        const timeout = services.chronometer.timeout(() => setWasRecentlyClicked(false), TIMEOUT_DURATION_MS);
        return () => {
            if (!timeout.isReleased()) {
                timeout.release();
            }
        };
    }, [services.chronometer, setWasRecentlyClicked, wasRecentlyClicked]);
    return {
        wasRecentlyClicked,
        setRecentlyClicked: _setRecentlyClicked,
        ref: elementRef,
    };
};
