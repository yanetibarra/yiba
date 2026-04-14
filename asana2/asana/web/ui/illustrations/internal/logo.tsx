import type { MiniIllustrationSize } from "asana/web/ui/illustrations/interfaces/illustration_sizes";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface LogoProps extends React.HTMLAttributes<HTMLImageElement> {
    className?: string;
    src: string;
    size?: MiniIllustrationSize;
    alt?: string;
    "data-testid"?: string;
}
export const Logo: React.FC<LogoProps> = ({ alt, className, size = "smallAvatar", src, "data-testid": dataTestId, ...domProps }) => (<img {...domProps} className={cx("Logo", `Logo--${size}`, className)} alt={alt || ""} src={src} data-testid={dataTestId}/>);
Logo.displayName = "Logo";
