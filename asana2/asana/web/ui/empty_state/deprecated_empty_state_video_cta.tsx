import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { EmptyStateCta } from "asana/web/ui/empty_state/empty_state_cta";
import { LightAssetFrame } from "asana/web/ui/empty_state/light_asset_frame/light_asset_frame";
import { useColorAsset } from "asana/web/ui/scss/tokens/helpers/color_asset_injector";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { Video } from "asana/web/ui/video/video";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export type DeprecatedEmptyStateVideoCtaSize = "small" | "medium";
export interface DeprecatedEmptyStateVideoCtaProps {
    className?: string;
    heading: React.ReactNode;
    subHeading: React.ReactNode;
    buttons?: React.ReactElement<{
        className?: string;
    }>[] | null;
    videoSrc: string;
    videoSrcDarkMode?: string;
    videoSize: DeprecatedEmptyStateVideoCtaSize;
    shouldLogDuration?: boolean;
    perfLogLocation?: string;
    services: UiServiceSet;
}
export const DeprecatedEmptyStateVideoCta: React.FC<DeprecatedEmptyStateVideoCtaProps> = ({ videoSrcDarkMode, services, perfLogLocation, shouldLogDuration, videoSize, videoSrc, className, heading, subHeading, buttons, }) => {
    const hasDarkModeAsset = Maybe.isSome(videoSrcDarkMode);
    const [videoInitialized, setVideoInitialized] = React.useState(false);
    const logVideoLoadDuration = (videoStartRenderTime: number): void => {
        setVideoInitialized(true);
        const durationMs = services.perfTiming.now() - videoStartRenderTime;
        services.perfLogger.logPerfEvent("LoadDeprecatedEmptyStateVideoCta", durationMs, {
            location: perfLogLocation,
        });
    };
    const onVideoLoadError = (): void => {
        services.errorNotification.recordWarning("Error encountered when trying to load video", {
            subscriberTaskIds: ["1201646933914531"],
        });
    };
    const shouldLogVideoLoadDuration = shouldLogDuration && perfLogLocation && !videoInitialized;
    const videoAsset = (src: string) => {
        const videoStartRenderTime = services.perfTiming.now();
        return (<Video src={src} className={cx("DeprecatedEmptyStateVideoCta-media", `DeprecatedEmptyStateVideoCta-media--${videoSize}`)} onCanPlay={shouldLogVideoLoadDuration
                ? () => logVideoLoadDuration(videoStartRenderTime)
                : undefined} onError={onVideoLoadError} loopVideo/>);
    };
    const asset = useColorAsset({
        asset: {
            defaultValue: videoAsset(videoSrc),
            darkValue: Maybe.mapOrElse(videoSrcDarkMode, src => videoAsset(src), videoAsset(videoSrc)),
        },
        services,
    });
    return (<div className={withHighlightSol(cx("DeprecatedEmptyStateVideoCta", className))}>
            <EmptyStateCta heading={heading} subHeading={subHeading} buttons={buttons} services={services}/>
            {hasDarkModeAsset ? (<div className="DeprecatedEmptyStateVideoCta-mediaContainer">{asset}</div>) : (<LightAssetFrame className={cx("DeprecatedEmptyStateVideoCta-mediaContainer", "DeprecatedEmptyStateVideoCta-mediaContainer--withFrame")}>
                    {asset}
                </LightAssetFrame>)}
        </div>);
};
DeprecatedEmptyStateVideoCta.displayName = "DeprecatedEmptyStateVideoCta";
