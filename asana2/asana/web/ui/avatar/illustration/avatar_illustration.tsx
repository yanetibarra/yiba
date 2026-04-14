import { type AvatarIllustrationPersonPathsStyle, avatarIllustrationPersonPaths, } from "asana/web/ui/avatar/illustration/avatar_illustration_person_paths";
import { BaseIcon, type BaseIconProps } from "asana/web/ui/icons/base_icon/base_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers/index";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type AvatarIllustrationSize = "xsmall" | "small" | "medium" | "large" | "xlarge" | "huge" | "mega" | "xmega";
export type AvatarIllustrationColor = "gray" | "purple" | "blue" | "green" | "orange";
export type AvatarIllustrationPersonStyle = AvatarIllustrationPersonPathsStyle;
export interface AvatarIllustrationProps extends BaseIconProps {
    className?: string;
    color: AvatarIllustrationColor;
    size: AvatarIllustrationSize;
    personStyle: AvatarIllustrationPersonStyle;
}
export const AvatarIllustration: React.FC<AvatarIllustrationProps> = pureComponent(({ className, color, size, personStyle, ...iconDomProps }) => (<div className={withHighlightSol(cx("AvatarIllustration", `AvatarIllustration--size${capitalize(size)}`, `AvatarIllustration--color${capitalize(color)}`, className))}>
            <BaseIcon {...iconDomProps} viewBox="0 0 64 64">
                {avatarIllustrationPersonPaths[personStyle].paths.map((path, index) => (<path key={index} d={path} className="AvatarIllustration-iconForeground"/>))}
            </BaseIcon>
        </div>));
AvatarIllustration.displayName = "AvatarIllustration";
