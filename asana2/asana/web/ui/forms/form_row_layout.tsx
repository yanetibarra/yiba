import cx from "asana/web/ui/util/class_names";
import React from "react";
export enum LabelPlacement {
    Left = 1,
    Top
}
export interface FormRowLayoutProps {
    children?: React.ReactNode;
    className?: string;
    labelPlacement?: LabelPlacement;
    label: React.ReactNode;
}
export const FormRowLayout: React.FC<FormRowLayoutProps> = ({ labelPlacement = LabelPlacement.Top, className, label, children, }) => {
    return (<div className={cx({
            "FormRowLayout--labelPlacementLeft": labelPlacement === LabelPlacement.Left,
            "FormRowLayout--labelPlacementTop": labelPlacement === LabelPlacement.Top,
        }, "FormRowLayout", className)}>
            <div className="FormRowLayout-label">{label}</div>
            <div className="FormRowLayout-contents">{children}</div>
        </div>);
};
FormRowLayout.displayName = "FormRowLayout";
