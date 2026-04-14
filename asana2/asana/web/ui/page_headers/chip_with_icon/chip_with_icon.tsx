import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export enum ChipWithIconStyle {
    Chip,
    Icon
}
export interface ChipWithIconProps {
    className?: string;
    color: ColorHelpers.CustomizationColor;
    colorMode?: ColorHelpers.ColorFriendlyMode;
    style?: ChipWithIconStyle;
    icon: React.ReactNode;
}
export const ChipWithIcon: React.FC<ChipWithIconProps> = props => {
    const colorStyle = ColorHelpers.styleNameForColor(props.color);
    const style = props.style || ChipWithIconStyle.Chip;
    const colorMode = props.colorMode || ColorHelpers.colorModes.None;
    return (<div className={cx({
            "ChipWithIcon--deuteranopia": colorMode === ColorHelpers.colorModes.Deuteranopia,
            "ChipWithIcon--withChipFill": style === ChipWithIconStyle.Chip,
            "ChipWithIcon--withIconFill": style === ChipWithIconStyle.Icon,
        }, `ChipWithIcon--color${colorStyle}`, "ChipWithIcon", props.className)}>
            {props.icon}
        </div>);
};
ChipWithIcon.displayName = "ChipWithIcon";
