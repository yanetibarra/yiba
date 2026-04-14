import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface CheckableInputRowStructureProps {
    className?: string;
    input: React.ReactElement<{
        className?: string;
    }>;
    children: React.ReactElement<{
        className?: string;
    }>;
    align?: Align;
}
export type Align = "top" | "center";
export const CheckableInputRowStructure: React.FC<CheckableInputRowStructureProps> = ({ className, input, children, align = "top", }: CheckableInputRowStructureProps) => {
    return (<div className={cx({
            "CheckableInputRowStructure--top": align === "top",
            "CheckableInputRowStructure--center": align === "center",
        }, "CheckableInputRowStructure", className)}>
            {React.cloneElement(input, {
            className: cx("CheckableInputRowStructure-input", input.props.className),
        })}
            {React.cloneElement(children, {
            className: cx("CheckableInputRowStructure-label", children.props.className),
        })}
        </div>);
};
CheckableInputRowStructure.displayName = "CheckableInputRowStructure";
