import { sizeToPx, getArtworkAndViewBoxSize, type AvatarShapeDefs, type AvatarSize, } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { Base } from "asana/web/ui/base/base";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
const outlineWidthPxBySize: Record<AvatarSize, number> = {
    "sizing-16": 1,
    "sizing-20": 1,
    "sizing-24": 1,
    "sizing-28": 1,
    "sizing-36": 1,
    "sizing-48": 1,
    "sizing-120": 2,
};
const focusOutlineWidthPx = 2;
export type AvatarThemeablePresentationOptions<T extends TypesAs = "div"> = TypesOptions<T> & {
    size: AvatarSize;
    shapeDefs: AvatarShapeDefs;
    imgUrl?: string;
    isDisabled?: boolean;
    isMuted?: boolean;
};
export type AvatarThemeablePresentationProps<T extends TypesAs = "div"> = TypesProps<AvatarThemeablePresentationOptions<T>>;
export const AvatarThemeablePresentation: Types<AvatarThemeablePresentationOptions<"div">> = pureComponent(createComponent<AvatarThemeablePresentationOptions>(({ as = "div", className, imgUrl, shapeDefs, size: sizeString, children, isDisabled, isMuted: isMutedProp, ...domProps }) => {
    const maskId = React.useId();
    const sizePx = sizeToPx(sizeString);
    const { shape, viewBoxSizePx } = getArtworkAndViewBoxSize(sizeString, shapeDefs);
    const outlineWidth = 2 * outlineWidthPxBySize[sizeString];
    const focusOutlineWidth = 2 * focusOutlineWidthPx;
    const isMuted = isDisabled || isMutedProp;
    return (<Base as={as} data-testid="avatar-themeable-presentation" className={withHighlightSol(cx("AvatarThemeablePresentation", `AvatarThemeablePresentation--size${sizePx}`, !isDisabled && "AvatarThemeablePresentation--isEnabled", isDisabled && "AvatarThemeablePresentation--isDisabled", !isMuted && "AvatarThemeablePresentation--isNotMuted", isMuted && "AvatarThemeablePresentation--isMuted", className), { type: "buildingBlock" })} {...domProps}>
                        {children && (<div className="AvatarThemeablePresentation-children">
                                
                                {children as React.ReactNode}
                            </div>)}
                        <svg viewBox={`0 0 ${viewBoxSizePx} ${viewBoxSizePx}`} width={sizePx} height={sizePx} className="AvatarThemeablePresentation-mainSvg">
                            <defs>
                                <mask id={maskId}>
                                    
                                    <rect width={viewBoxSizePx} height={viewBoxSizePx} fill="black"/>
                                    
                                    {React.cloneElement(shape, { fill: "white" })}
                                </mask>
                            </defs>
                            <g mask={`url(#${maskId})`}>
                                <rect className="AvatarThemeablePresentation-backgroundColor" width={viewBoxSizePx} height={viewBoxSizePx}/>
                                {imgUrl ? (<image width={viewBoxSizePx} height={viewBoxSizePx} href={imgUrl} preserveAspectRatio="xMidYMid slice"/>) : null}
                            </g>
                            <g mask={`url(#${maskId})`}>
                                {React.cloneElement(shape, {
            className: "AvatarThemeablePresentation-innerOutline",
            strokeWidth: outlineWidth * 2,
        })}
                                {React.cloneElement(shape, {
            className: "AvatarThemeablePresentation-outline",
            strokeWidth: outlineWidth,
        })}
                            </g>
                            <g mask={`url(#${maskId})`}>
                                {React.cloneElement(shape, {
            className: "AvatarThemeablePresentation-focusInnerOutline",
            strokeWidth: focusOutlineWidth * 2,
        })}
                                {React.cloneElement(shape, {
            className: "AvatarThemeablePresentation-focusOutline",
            strokeWidth: focusOutlineWidth,
        })}
                            </g>
                        </svg>
                        <svg viewBox={`0 0 ${viewBoxSizePx} ${viewBoxSizePx}`} width={sizePx} height={sizePx} className="AvatarThemeablePresentation-backgroundOverlayContainer">
                            <rect className="AvatarThemeablePresentation-backgroundOverlay" width={viewBoxSizePx} height={viewBoxSizePx} mask={`url(#${maskId})`}/>
                        </svg>
                    </Base>);
}));
AvatarThemeablePresentation.displayName = "AvatarThemeablePresentation";
