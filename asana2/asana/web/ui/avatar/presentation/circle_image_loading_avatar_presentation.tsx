import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { AvatarCustomizationColor, BorderSentiment, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { AvatarImageLoadingSwitcher } from "asana/web/ui/avatar/helpers/avatar_image_loading_switcher";
import type { AvatarSize } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { CircleImageAvatarPresentation } from "asana/web/ui/avatar/presentation/circle_image_avatar_presentation";
import { CircleLoadingAvatarPresentation } from "asana/web/ui/avatar/presentation/circle_loading_avatar_presentation";
import { CircleTextAvatarPrimaryPresentation } from "asana/web/ui/avatar/presentation/circle_text_avatar_primary_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type CircleImageLoadingAvatarPresentationSize = AvatarSize;
export type CircleImageLoadingAvatarPresentationColor = AvatarCustomizationColor;
export interface CircleImageLoadingAvatarPresentationOptions<T extends TypesAs = "div"> extends TypesOptions<T> {
    size: CircleImageLoadingAvatarPresentationSize;
    imgUrl: string | null;
    text: string;
    color: CircleImageLoadingAvatarPresentationColor;
    isDisabled?: boolean;
    isMuted?: boolean;
    borderSentiment?: BorderSentiment;
    isInteractive?: boolean;
    services: UiServiceSet;
}
export type CircleImageLoadingAvatarPresentationProps<T extends TypesAs = "div"> = TypesProps<CircleImageLoadingAvatarPresentationOptions<T>>;
export const CircleImageLoadingAvatarPresentation: Types<CircleImageLoadingAvatarPresentationOptions<"div">> = pureComponent(createComponent<CircleImageLoadingAvatarPresentationOptions>(({ size, color, imgUrl, text, isDisabled = false, isMuted = false, borderSentiment, isInteractive, services, ...props }) => {
    const sharedProps = {
        size,
        ...props,
    };
    const renderLoading = () => <CircleLoadingAvatarPresentation {...sharedProps}/>;
    const renderImage = (loadedImgUrl: string) => (<CircleImageAvatarPresentation {...sharedProps} isDisabled={isDisabled} isMuted={isMuted} imgUrl={loadedImgUrl} color={color} borderSentiment={borderSentiment} isInteractive={isInteractive}/>);
    const renderFallback = () => (<CircleTextAvatarPrimaryPresentation {...sharedProps} isDisabled={isDisabled} isMuted={isMuted} text={text} color={color} borderSentiment={borderSentiment} isInteractive={isInteractive}/>);
    return (<AvatarImageLoadingSwitcher imgUrl={imgUrl} services={services} renderLoading={renderLoading} renderImage={renderImage} renderFallback={renderFallback}/>);
}));
CircleImageLoadingAvatarPresentation.displayName = "CircleImageLoadingAvatarPresentation";
