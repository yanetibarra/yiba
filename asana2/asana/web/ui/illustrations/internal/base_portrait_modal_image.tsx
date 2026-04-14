import cx from "asana/web/ui/util/class_names";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export type BasePortraitModalImageSize = "small" | "medium" | "large";
export interface BasePortraitModalImageProps {
    className?: string;
    src: string;
    size?: BasePortraitModalImageSize;
    ariaLabel?: string;
    "data-testid"?: string;
}
export const BasePortraitModalImage: React.FC<BasePortraitModalImageProps> = ({ className, src, size, ariaLabel, "data-testid": dataTestId, }) => {
    return (<div className={cx({
            [`BasePortraitModalImage--${size}`]: Maybe.isSome(size),
        }, "BasePortraitModalImage", className)} style={{
            backgroundImage: `url(${src})`,
        }} aria-label={ariaLabel || ""} data-testid={dataTestId}/>);
};
BasePortraitModalImage.displayName = "BasePortraitModalImage";
