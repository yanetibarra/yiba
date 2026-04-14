import { type BaseIconProps, BaseIcon } from "asana/web/ui/icons/base_icon/base_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type CompoundIconKind = "compound";
export interface CompoundNavIconPaths {
    innerPath: string;
    outerPath: string;
}
export type CompoundNavIconType = React.FC<BaseIconProps>;
const viewBox = `0 0 40 40`;
export function defineCompoundNavIcon({ className: iconClassName, paths, }: {
    className?: string;
    paths: CompoundNavIconPaths;
}): CompoundNavIconType {
    const CompoundNavIcon: CompoundNavIconType = React.memo(({ className, ...domProps }) => {
        const { innerPath, outerPath } = paths;
        return (<BaseIcon data-testid={iconClassName} {...domProps} className={withHighlightSol(cx("CompoundNavIcon", iconClassName, className))} viewBox={viewBox}>
                <path d={outerPath} className="CompoundNavIcon-outer"/>
                <path d={innerPath} className="CompoundNavIcon-inner"/>
            </BaseIcon>);
    });
    CompoundNavIcon.displayName = iconClassName;
    return CompoundNavIcon;
}
