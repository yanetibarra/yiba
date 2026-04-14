import { type BaseIconProps, BaseIcon } from "asana/web/ui/icons/base_icon/base_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface CompoundIconProps extends BaseIconProps {
    size?: CompoundIconSize;
}
export type CompoundIconSize = "xsmall" | "small" | "medium" | "large";
export type CompoundIconKind = "compound";
export interface CompoundIconPaths {
    innerPath: string;
    outerPath: string;
}
export type CompoundIconType = React.FC<CompoundIconProps>;
const getViewBox = (size: CompoundIconSize) => {
    switch (size) {
        case "xsmall":
        case "medium":
            return `0 0 24 24`;
        case "small":
        case "large":
            return `0 0 32 32`;
    }
};
export function defineCompoundIcon({ className: iconClassName, largePaths, smallPaths, }: {
    className?: string;
    largePaths: CompoundIconPaths;
    smallPaths: CompoundIconPaths;
}): CompoundIconType {
    const getPaths = (size: CompoundIconSize) => {
        switch (size) {
            case "xsmall":
            case "medium":
                return smallPaths;
            case "small":
            case "large":
                return largePaths;
        }
    };
    const CompoundIcon: CompoundIconType = React.memo(({ className, size = "small", ...domProps }) => {
        const { innerPath, outerPath } = getPaths(size);
        return (<BaseIcon data-testid={iconClassName} {...domProps} className={withHighlightSol(cx({
                [`CompoundIcon--${size}`]: !!size,
            }, "CompoundIcon", iconClassName, className))} viewBox={getViewBox(size)}>
                    <path d={outerPath} className="CompoundIcon-outer"/>
                    <path d={innerPath} className="CompoundIcon-inner"/>
                </BaseIcon>);
    });
    CompoundIcon.displayName = iconClassName;
    return CompoundIcon;
}
