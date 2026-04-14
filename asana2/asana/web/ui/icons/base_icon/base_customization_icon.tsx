import type CoreServiceSet from "asana/web/service_sets/core_service_set";
import type * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { BaseIcon } from "asana/web/ui/icons/base_icon/base_icon";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import type * as React from "react";
export const BaseCustomizationIconDimensionOptions = ["12", "16", "24", "48"] as const;
export type BaseCustomizationIconDimension = (typeof BaseCustomizationIconDimensionOptions)[number];
export type BaseCustomizationIconColor = ColorHelpers.CustomizationColor | "icon";
export interface BaseCustomizationIconProps extends CustomizationIconComponentProps {
    path: string;
}
export interface CustomizationIconComponentProps {
    dimension: BaseCustomizationIconDimension;
    ariaLabel?: string;
    color: BaseCustomizationIconColor;
    className?: string;
    services: CoreServiceSet;
}
export const BaseCustomizationIcon: React.FC<BaseCustomizationIconProps> = pureComponent(({ path, dimension, ariaLabel, color, className, services }) => {
    const _getColorName = () => {
        switch (color) {
            case "icon":
                return color;
            case "none":
            case "red":
            case "orange":
            case "yellow-orange":
            case "yellow":
            case "yellow-green":
            case "green":
            case "blue-green":
            case "aqua":
            case "blue":
            case "indigo":
            case "purple":
            case "magenta":
            case "hot-pink":
            case "pink":
            case "cool-gray":
                return color;
            default:
                const _exhaustive: never = color;
                return "foreground";
        }
    };
    return (<BaseIcon className={cx("BaseCustomizationIcon", `BaseCustomizationIcon--${dimension}`, `BaseCustomizationIcon--${_getColorName()}`, className)} ariaLabel={ariaLabel} viewBox="0 0 24 24">
                <path d={path}/>
            </BaseIcon>);
});
BaseCustomizationIcon.displayName = "BaseCustomizationIcon";
