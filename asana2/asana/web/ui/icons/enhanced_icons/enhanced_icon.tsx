import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { AiGradientSvgDefs } from "asana/web/ui/colors/ai_gradient_svg_defs";
import { BaseIcon, type BaseIconProps } from "asana/web/ui/icons/base_icon/base_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import { capitalize } from "asana/web/util/string_helpers/index";
import React from "react";
export interface EnhancedIconProps extends BaseIconProps {
    services: UiServiceSet;
    className?: string;
    color?: EnhancedIconColor;
    size: EnhancedIconSize;
}
export type EnhancedIconComponent = React.FC<EnhancedIconProps>;
export type EnhancedIconSize = "small" | "medium" | "large";
export type EnhancedIconColor = "default" | "purple" | "blue" | "green" | "yellow" | "orange" | "disabled" | "ai";
export type EnhancedIconPathDictionary = Record<EnhancedIconSize, {
    weakPaths: string[];
    strongPaths: string[];
}>;
const enhancedIconViewBox = {
    small: "0 0 32 32",
    medium: "0 0 48 48",
    large: "0 0 64 64",
} as const;
export function defineEnhancedIcon(pathDictionary: EnhancedIconPathDictionary, displayName: string): EnhancedIconComponent {
    const EnhancedIcon: EnhancedIconComponent = React.memo(({ className, services, color = "default", size, ...domProps }) => {
        const { strongPaths, weakPaths } = pathDictionary[size];
        const gradientId = useUniqueId();
        const isAiRebrandEnabled = services.experiments.enabled("ai_2026_branding_adjustment");
        const fill = color === "ai" && !isAiRebrandEnabled ? `url("#${gradientId}")` : undefined;
        return (<BaseIcon data-testid={displayName} {...domProps} className={withHighlightSol(cx("EnhancedIcon", `EnhancedIcon--size${capitalize(size)}`, `EnhancedIcon--color${capitalize(color)}`, color === "ai" && isAiRebrandEnabled
                ? "EnhancedIcon--colorAiRebrand"
                : null, className, displayName))} viewBox={enhancedIconViewBox[size]}>
                    {color === "ai" ? <AiGradientSvgDefs id={gradientId}/> : null}
                    {strongPaths.map((path, index) => (<path key={index} d={path} fill={fill} className="EnhancedIcon-strongPath"/>))}
                    {weakPaths.map((path, index) => (<path key={index} d={path} fill={fill} className="EnhancedIcon-weakPath"/>))}
                </BaseIcon>);
    });
    EnhancedIcon.displayName = displayName;
    return EnhancedIcon;
}
