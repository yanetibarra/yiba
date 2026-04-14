import { InlineText } from "asana/web/ui/typography/inline_text";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers/index";
import React from "react";
export interface DeprecatedLeftIconItemStructureProps {
    align?: "top" | "center";
    className?: string;
    icon?: React.ReactElement<{
        className?: string;
    }>;
    isDisabled?: boolean;
    isHighlighted?: boolean;
}
export const DeprecatedLeftIconItemStructure: React.FC<React.PropsWithChildren<DeprecatedLeftIconItemStructureProps>> = ({ className, icon, isDisabled = false, align = "center", isHighlighted, children }) => {
    return (<div className={cx({
            "DeprecatedLeftIconItemStructure--isHighlighted": !!isHighlighted,
        }, "DeprecatedLeftIconItemStructure", `DeprecatedLeftIconItemStructure--align${capitalize(align)}`, className)}>
            {icon && (<span className={`DeprecatedLeftIconItemStructure-icon ${isDisabled ? "DeprecatedLeftIconItemStructure-icon--disabled" : ""}`}>
                    {icon}
                </span>)}
            {children && (<InlineText className="DeprecatedLeftIconItemStructure-label" overflow="truncate" size="medium">
                    {children}
                </InlineText>)}
        </div>);
};
DeprecatedLeftIconItemStructure.displayName = "DeprecatedLeftIconItemStructure";
