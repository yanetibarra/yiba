import type { DeprecatedIllustrationSize } from "asana/web/ui/illustrations/interfaces/illustration_sizes";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type DeprecatedIllustrationKind = "scene" | "spot";
export interface DeprecatedIllustrationProps extends React.HTMLAttributes<HTMLImageElement> {
    className?: string;
    src: string;
    kind: DeprecatedIllustrationKind;
    size?: DeprecatedIllustrationSize;
    alt?: string;
    "data-testid"?: string;
}
export const DeprecatedIllustration: React.FC<DeprecatedIllustrationProps> = ({ className, src, kind, size = "small", alt, "data-testid": dataTestId, ...domProps }) => (<img {...domProps} className={cx("DeprecatedIllustration", `DeprecatedIllustration--${size}`, `DeprecatedIllustration--${kind}`, className)} alt={alt || ""} src={src} data-testid={dataTestId}/>);
DeprecatedIllustration.displayName = "DeprecatedIllustration";
