import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export interface AspectRatioBackfillProps {
    render: (style?: React.CSSProperties) => React.ReactElement;
    services: UiServiceSet;
    width: number;
    height: number;
}
export const AspectRatioBackfill: React.FC<AspectRatioBackfillProps> = ({ render, services, width, height, }) => {
    const maybeVersion = services.browserHost.version();
    const browserSupportsAspectRatio = !(services.browserHost.isSafari() &&
        Maybe.isSome(maybeVersion) &&
        maybeVersion < 15);
    if (browserSupportsAspectRatio) {
        return render({ aspectRatio: `${width} / ${height}` });
    }
    else {
        const paddingPercentage = (height / width) * 100;
        return (<div className="AspectRatioBackfill-wrapper" style={{
                paddingTop: `${paddingPercentage}%`,
            }}>
                {render({
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
            })}
            </div>);
    }
};
AspectRatioBackfill.displayName = "AspectRatioBackfill";
