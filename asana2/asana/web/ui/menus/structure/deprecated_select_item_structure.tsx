import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { CheckMiniIcon } from "asana/web/ui/icons/check_mini_icon";
import { InlineText } from "asana/web/ui/typography/inline_text";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface DeprecatedSelectItemStructureProps {
    className?: string;
    isHighlighted?: boolean;
    isSelected: boolean;
    services: UiServiceSet;
}
export const DeprecatedSelectItemStructure: React.FC<React.PropsWithChildren<DeprecatedSelectItemStructureProps>> = ({ className, isHighlighted, isSelected, children, services }) => {
    return (<div className={cx({
            "DeprecatedSelectItemStructure--isHighlighted": !!isHighlighted,
        }, "DeprecatedSelectItemStructure", className)}>
            <span className="DeprecatedSelectItemStructure-icon">
                {isSelected ? <CheckMiniIcon /> : null}
            </span>
            <InlineText className="DeprecatedSelectItemStructure-label" overflow="truncate" size="medium">
                {children}
            </InlineText>
        </div>);
};
DeprecatedSelectItemStructure.displayName = "DeprecatedSelectItemStructure";
