import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useImageLoadingState } from "asana/web/ui/util/image_loading/use_image_loading_state";
import { pureComponent } from "luna/web/framework/pure_component";
import type React from "react";
export interface AvatarImageLoadingSwitcherProps {
    imgUrl: string | null;
    renderLoading: () => React.ReactElement;
    renderImage: (imgUrl: string) => React.ReactElement;
    renderFallback: () => React.ReactElement;
    services: UiServiceSet;
}
export const AvatarImageLoadingSwitcher: React.FC<AvatarImageLoadingSwitcherProps> = pureComponent(({ imgUrl, renderLoading, renderImage, renderFallback }) => {
    const { resultStatus, lastSuccessResult } = useImageLoadingState(imgUrl);
    if (resultStatus === "loading" && lastSuccessResult === null) {
        return renderLoading();
    }
    if (lastSuccessResult) {
        return renderImage(lastSuccessResult);
    }
    return renderFallback();
});
AvatarImageLoadingSwitcher.displayName = "AvatarImageLoadingSwitcher";
