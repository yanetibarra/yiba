import { getArtworkAndViewBoxSize, sizeToPx, type AvatarShapeDefs, type AvatarSize, } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { Base } from "asana/web/ui/base/base";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface LoadingAvatarThemeablePresentationOptions<T extends TypesAs = "div"> extends TypesOptions<T> {
    size: AvatarSize;
    shapeDefs: AvatarShapeDefs;
}
export type LoadingAvatarThemeablePresentationProps<T extends TypesAs = "div"> = TypesProps<LoadingAvatarThemeablePresentationOptions<T>>;
export const LoadingAvatarThemeablePresentation: Types<LoadingAvatarThemeablePresentationOptions<"div">> = pureComponent(createComponent<LoadingAvatarThemeablePresentationOptions>(({ as = "div", className, size, shapeDefs, ...props }) => {
    const maskId = React.useId();
    const sizePx = sizeToPx(size);
    const { shape, viewBoxSizePx } = getArtworkAndViewBoxSize(size, shapeDefs);
    return (<Base as={as} {...props} className={withHighlightSol(cx("LoadingAvatarThemeablePresentation", `LoadingAvatarThemeablePresentation--size${sizePx}`, className), { type: "buildingBlock" })}>
                    <svg className="LoadingAvatarThemeablePresentation-svg" viewBox={`0 0 ${viewBoxSizePx} ${viewBoxSizePx}`} width={sizePx} height={sizePx}>
                        <defs>
                            <mask id={maskId}>
                                
                                <rect width={viewBoxSizePx} height={viewBoxSizePx} fill="black"/>
                                
                                {React.cloneElement(shape, { fill: "white" })}
                            </mask>
                        </defs>
                        <foreignObject x="0" y="0" width={viewBoxSizePx} height={viewBoxSizePx} mask={`url(#${maskId})`}>
                            <div className="LoadingAvatarThemeablePresentation-loadingIndicator"/>
                        </foreignObject>
                    </svg>
                </Base>);
}));
LoadingAvatarThemeablePresentation.displayName = "LoadingAvatarThemeablePresentation";
