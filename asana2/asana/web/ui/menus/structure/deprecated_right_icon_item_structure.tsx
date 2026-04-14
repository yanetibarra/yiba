import { InlineText } from "asana/web/ui/typography/inline_text";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers/index";
import React from "react";
export interface DeprecatedRightIconItemStructureProps {
    align?: "top" | "center";
    className?: string;
    icon?: React.ReactElement<{
        className?: string;
    }>;
    isHighlighted?: boolean;
}
export const DeprecatedRightIconItemStructure: React.FC<React.PropsWithChildren<DeprecatedRightIconItemStructureProps>> = ({ align = "center", className, icon, isHighlighted, children }) => {
    return (<div className={cx({
            "DeprecatedRightIconItemStructure--isHighlighted": !!isHighlighted,
        }, "DeprecatedRightIconItemStructure", `DeprecatedRightIconItemStructure--align${capitalize(align)}`, className)}>
            {children && (<InlineText className="DeprecatedRightIconItemStructure-label" overflow="truncate" size="medium">
                    {children}
                </InlineText>)}
            {icon && <span className="DeprecatedRightIconItemStructure-icon">{icon}</span>}
        </div>);
};
DeprecatedRightIconItemStructure.displayName = "DeprecatedRightIconItemStructure";
