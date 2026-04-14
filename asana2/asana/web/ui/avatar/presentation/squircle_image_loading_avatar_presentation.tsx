import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { AvatarCustomizationColor } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import type { IconAvatarSize, PrimaryIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { AvatarImageLoadingSwitcher } from "asana/web/ui/avatar/helpers/avatar_image_loading_switcher";
import { SquircleIconAvatarPrimaryPresentation } from "asana/web/ui/avatar/presentation/squircle_icon_avatar_primary_presentation";
import { SquircleImageAvatarPresentation } from "asana/web/ui/avatar/presentation/squircle_image_avatar_presentation";
import { SquircleLoadingAvatarPresentation } from "asana/web/ui/avatar/presentation/squircle_loading_avatar_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type SquircleImageLoadingAvatarPresentationColor = AvatarCustomizationColor;
export interface SquircleImageLoadingAvatarPresentationOptions<T extends TypesAs = "div"> extends TypesOptions<T> {
    size: IconAvatarSize;
    imgUrl: string | null;
    iconDefs: PrimaryIconDefs;
    color: SquircleImageLoadingAvatarPresentationColor;
    isDisabled?: boolean;
    isMuted?: boolean;
    isInteractive?: boolean;
    services: UiServiceSet;
}
export type SquircleImageLoadingAvatarPresentationProps<T extends TypesAs = "div"> = TypesProps<SquircleImageLoadingAvatarPresentationOptions<T>>;
export const SquircleImageLoadingAvatarPresentation: Types<SquircleImageLoadingAvatarPresentationOptions<"div">> = pureComponent(createComponent<SquircleImageLoadingAvatarPresentationOptions>(({ size, color, imgUrl, iconDefs, isDisabled = false, isMuted = false, isInteractive, services, ...props }) => {
    const sharedProps = {
        size,
        ...props,
    };
    const renderLoading = () => <SquircleLoadingAvatarPresentation {...sharedProps}/>;
    const renderImage = (loadedImgUrl: string) => (<SquircleImageAvatarPresentation {...sharedProps} imgUrl={loadedImgUrl} color={color} isDisabled={isDisabled} isMuted={isMuted} isInteractive={isInteractive}/>);
    const renderFallback = () => (<SquircleIconAvatarPrimaryPresentation {...sharedProps} iconDefs={iconDefs} color={color} isDisabled={isDisabled} isMuted={isMuted} isInteractive={isInteractive}/>);
    return (<AvatarImageLoadingSwitcher imgUrl={imgUrl} services={services} renderLoading={renderLoading} renderImage={renderImage} renderFallback={renderFallback}/>);
}));
SquircleImageLoadingAvatarPresentation.displayName = "SquircleImageLoadingAvatarPresentation";
