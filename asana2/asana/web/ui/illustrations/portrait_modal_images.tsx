import { BasePortraitModalImage, type BasePortraitModalImageSize, type BasePortraitModalImageProps, } from "asana/web/ui/illustrations/internal/base_portrait_modal_image";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface PortraitModalImagesProps extends Omit<BasePortraitModalImageProps, "src"> {
    className?: string;
    size: BasePortraitModalImageSize;
    ariaLabel?: string;
}
export type PortraitModalImage = React.FC<PortraitModalImagesProps>;
const defineNonColorThemeAwareIllustration: (name: string, src: string) => PortraitModalImage = (name: string, src: string) => {
    const displayName = `${name}PortraitModalImage`;
    const PortraitModalImage: PortraitModalImage = ({ ariaLabel, className, size, ...domProps }) => (<BasePortraitModalImage {...domProps} className={withHighlightSol(className)} size={size} ariaLabel={ariaLabel} src={src} data-testid={displayName}/>);
    PortraitModalImage.displayName = displayName;
    return PortraitModalImage;
};
export const PortraitModalImages = {
    CheckMarkAndTriangles: defineNonColorThemeAwareIllustration("CheckMarkAndTriangles", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/9e3f00ce9346067bc14ed5408bdf30bc90218bbd/checkmark_and_triangles_vertical.png") as PortraitModalImage,
    SquaresAndCircles: defineNonColorThemeAwareIllustration("SquaresAndCircles", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6b486e04b98feddfb0159f75040941441d55bd09/squares_and_circles@2x.png") as PortraitModalImage,
} as const;
export const SamplePortraitModalImage: PortraitModalImage = defineNonColorThemeAwareIllustration("Sample", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/b77d4be923afbfe788db2d78b081362cec9689f4/computer_illustration_240x640.svg");
