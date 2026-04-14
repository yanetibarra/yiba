import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface BaseCompactModalImageProps extends React.HTMLAttributes<HTMLImageElement> {
    className?: string;
    src: string;
    alt?: string;
    "data-testid"?: string;
}
export const BaseCompactModalImage: React.FC<BaseCompactModalImageProps> = ({ className, src, alt, "data-testid": dataTestId, ...domProps }) => {
    return (<img {...domProps} className={cx("BaseCompactModalImage", className)} alt={alt || ""} src={src} data-testid={dataTestId}/>);
};
BaseCompactModalImage.displayName = "BaseCompactModalImage";
