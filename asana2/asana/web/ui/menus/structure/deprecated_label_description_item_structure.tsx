import { InlineText } from "asana/web/ui/typography/inline_text";
import { Typography } from "asana/web/ui/typography/typography";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface DeprecatedLabelDescriptionItemStructureProps {
    className?: string;
    description: React.ReactNode;
}
export const DeprecatedLabelDescriptionItemStructure: React.FC<React.PropsWithChildren<DeprecatedLabelDescriptionItemStructureProps>> = ({ className, children, description }) => {
    return (<div className={cx("DeprecatedLabelDescriptionItemStructure", className)}>
            <InlineText className="DeprecatedLabelDescriptionItemStructure-label" overflow="truncate" size="medium">
                {children}
            </InlineText>
            <Typography className="DeprecatedLabelDescriptionItemStructure-description" overflow="wrap" color="weak" size="small">
                {description}
            </Typography>
        </div>);
};
DeprecatedLabelDescriptionItemStructure.displayName = "DeprecatedLabelDescriptionItemStructure";
