import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import * as LocaleHelpers from "asana/web/util/i18n_helpers/locale_helpers";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export interface WistiaVideoProps {
    className?: string;
    locale: string | null | undefined;
    wistiaCode: string;
    volumeOn?: boolean;
    browserAllowAutoplay?: boolean;
}
function _videoUrl(props: WistiaVideoProps) {
    const languageCodeForWistiaCaptions = Maybe.isSome(props.locale)
        ? LocaleHelpers.languageCodeForWistiaCaptionsOrDefault(props.locale)
        : null;
    let wistiaArgs = "?playerPreference=html5" + "&autoPlay=true" + "&volume=" + (props.volumeOn ? "1" : "0");
    if (languageCodeForWistiaCaptions) {
        wistiaArgs +=
            "&plugin%5Bcaptions-v1%5D%5BonByDefault%5D=true" +
                `&plugin%5Bcaptions-v1%5D%5Blanguage%5D=${languageCodeForWistiaCaptions}`;
    }
    return "https://fast.wistia.net/embed/iframe/" + props.wistiaCode + wistiaArgs;
}
export const WistiaVideo: React.FC<WistiaVideoProps> = (props: WistiaVideoProps) => {
    return (<iframe className={withHighlightSol(cx("WistiaVideo-iframe", props.className))} src={_videoUrl(props)} scrolling="no" frameBorder="0" allow={props.browserAllowAutoplay ? "autoplay" : ""} allowFullScreen sandbox="allow-popups allow-same-origin allow-scripts allow-modals" tabIndex={0}/>);
};
WistiaVideo.displayName = "WistiaVideo";
