import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import React from "react";
type Props = {
    mediaQueryToCheck: string;
    render: (doesMatch: boolean) => React.ReactElement | null;
    services: UiServiceSet;
};
export function getMediaQueryList(mediaQueryToCheck: string, services: UiServiceSet): MediaQueryList | undefined {
    try {
        return services.window.matchMedia(mediaQueryToCheck);
    }
    catch {
        return undefined;
    }
}
export function useMediaMatch({ mediaQueryToCheck, services, }: {
    mediaQueryToCheck: string;
    services: UiServiceSet;
}): boolean {
    const mediaQueryList = React.useRef<MediaQueryList>();
    const [doesMatch, setDoesMatch] = React.useState(getMediaQueryList(mediaQueryToCheck, services)?.matches || false);
    const onChange = React.useCallback((event: MediaQueryListEvent) => {
        setDoesMatch(event.matches);
    }, []);
    React.useEffect(() => {
        mediaQueryList.current = getMediaQueryList(mediaQueryToCheck, services);
        if (mediaQueryList &&
            mediaQueryList.current &&
            "addEventListener" in mediaQueryList.current) {
            mediaQueryList.current.addEventListener("change", onChange);
        }
        return () => {
            mediaQueryList.current?.removeEventListener("change", onChange);
            mediaQueryList.current = undefined;
        };
    }, [mediaQueryToCheck, onChange, services]);
    return doesMatch;
}
export const MediaMatch: React.FC<Props> = ({ mediaQueryToCheck, render, services }) => {
    const doesMatch = useMediaMatch({
        mediaQueryToCheck,
        services,
    });
    return render(doesMatch);
};
MediaMatch.displayName = "MediaMatch";
