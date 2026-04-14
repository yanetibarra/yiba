import { LegendBase } from "asana/web/ui/forms/checkable_inputs/legend_base";
import { type RadioOrCheckboxGroupStructureProps, RadioOrCheckboxGroupStructure, } from "asana/web/ui/forms/checkable_inputs/radio_or_checkbox_group_structure";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface RadioOrCheckboxGroupProps {
    className?: string;
    title?: React.ReactElement<{}>;
    children: RadioOrCheckboxGroupStructureProps["children"];
    titleGap?: RadioOrCheckboxGroupStructureProps["legendGap"];
    gap?: RadioOrCheckboxGroupStructureProps["gap"];
}
export const RadioOrCheckboxGroup: React.FC<RadioOrCheckboxGroupProps> = ({ className, title, titleGap, gap, children, }) => {
    return (<RadioOrCheckboxGroupStructure className={withHighlightSol(className, { type: "deprecated" })} legend={title && <LegendBase>{title}</LegendBase>} legendGap={titleGap} gap={gap}>
            {children}
        </RadioOrCheckboxGroupStructure>);
};
RadioOrCheckboxGroup.displayName = "RadioOrCheckboxGroup";
