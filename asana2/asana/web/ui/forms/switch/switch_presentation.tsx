import type { CompoundIconSize } from "asana/web/ui/icons/compound/compound_icon";
import { TaskCompletionCompoundIcon } from "asana/web/ui/icons/compound/task_completion_compound_icon";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type SwitchPresentationSize = "small" | "medium" | "large";
export interface SwitchPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    isSelected: boolean;
    isDisabled?: boolean;
    size?: SwitchPresentationSize;
}
const IconSize: Record<SwitchPresentationSize, CompoundIconSize> = {
    small: "xsmall",
    medium: "small",
    large: "medium",
};
export const SwitchPresentation: React.ForwardRefComponent<HTMLDivElement, SwitchPresentationProps> = React.forwardRef<HTMLDivElement, SwitchPresentationProps>(({ className, isSelected, isDisabled, size = "medium", ...divProps }, ref) => {
    return (<div className={cx({
            "SwitchPresentation--checked": !!isSelected,
            "SwitchPresentation--disabled": !!isDisabled,
        }, "SwitchPresentation", `SwitchPresentation--${size}`, className)} ref={ref} {...divProps}>
                <TaskCompletionCompoundIcon className="SwitchPresentation-checkCircle" size={IconSize[size]}/>
            </div>);
});
SwitchPresentation.displayName = "SwitchPresentation";
