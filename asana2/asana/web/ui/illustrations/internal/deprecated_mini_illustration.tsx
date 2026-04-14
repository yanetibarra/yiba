import type { MiniIllustrationSize } from "asana/web/ui/illustrations/interfaces/illustration_sizes";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface DeprecatedMiniIllustrationProps {
    className?: string;
    src: string;
    size?: MiniIllustrationSize;
    alt?: string;
}
export const DeprecatedMiniIllustration: React.FC<DeprecatedMiniIllustrationProps> = pureComponent(({ alt, className, size = "smallAvatar", src }) => (<img className={withHighlightSol(cx("DeprecatedMiniIllustration", `DeprecatedMiniIllustration--${size}`, className), { type: "deprecated" })} alt={alt || ""} src={src}/>));
DeprecatedMiniIllustration.displayName = "DeprecatedMiniIllustration";
