import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useSolPlaygroundTuningContext } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { ButtonGroup } from "asana/web/ui/buttons/button_group/button_group";
import { ButtonRadio } from "asana/web/ui/buttons/forms/button_radio";
import { SegmentButtonRadio } from "asana/web/ui/buttons/forms/segment_button_radio";
import { ButtonSegmentGroupPresentation } from "asana/web/ui/segmented_control/presentation/button_segment_group_presentation";
import cx from "asana/web/ui/util/class_names";
import { KeyCode } from "asana/web/util/event_helpers/index";
import React, { useRef } from "react";
enum Step {
    Right = 1,
    Left = -1
}
export interface ButtonRadioGroupOption<T extends string = string> {
    label: React.ReactNode;
    value: T;
    isDisabled?: boolean;
    disabledTooltipText?: string;
}
export interface ButtonRadioGroupProps<T extends string = string> {
    id: string;
    className?: string;
    isStretched?: boolean;
    value: T;
    onChange: (value: T) => void;
    options: ButtonRadioGroupOption<T>[];
    services: UiServiceSet;
    isInverse?: boolean;
    size?: "small" | "medium" | "large" | "xlarge";
}
export interface ButtonRadioGroupState {
    isFocused: boolean;
}
export const ButtonRadioGroup: {
    <T extends string>({ id, className, isStretched, value, onChange, options, services, isInverse, size, }: ButtonRadioGroupProps<T>): JSX.Element;
    displayName: string;
} = <T extends string>({ id, className, isStretched = false, value, onChange, options, services, isInverse, size, }: ButtonRadioGroupProps<T>): JSX.Element => {
    const tuningContext = useSolPlaygroundTuningContext();
    const useUpdatedSegmentedControls = tuningContext?.updatedSegmentedControls ?? false;
    const optionRefs = useRef<Array<HTMLDivElement & HTMLSpanElement>>([]);
    const getTabIndex = (isSelected: boolean, index: number) => {
        if ((value === null || value === undefined) && index === 0) {
            return 0;
        }
        return isSelected ? 0 : -1;
    };
    const handleKeyDown = (event: React.KeyboardEvent) => {
        switch (event.keyCode) {
            case KeyCode.ArrowLeft:
                selectNextOption(Step.Left);
                break;
            case KeyCode.ArrowRight:
                selectNextOption(Step.Right);
                break;
        }
    };
    const selectNextOption = (step: Step) => {
        const currentIndex = options.findIndex(option => value === option.value);
        if (currentIndex === -1) {
            return;
        }
        const nextIndex = currentIndex + step >= 0 ? (currentIndex + step) % options.length : options.length - 1;
        onChange(options[nextIndex]!.value);
        optionRefs.current[nextIndex].focus();
    };
    const saveRef = (index: number) => (ref: HTMLDivElement & HTMLSpanElement): void => {
        if (ref) {
            optionRefs.current[index] = ref;
        }
    };
    const selectedIndex = options.findIndex(option => option.value === value);
    if (useUpdatedSegmentedControls) {
        return (<ButtonSegmentGroupPresentation aria-labelledby={id} className={cx("ButtonRadioGroup", className)} selectedIndex={selectedIndex} size={size} services={services} role="radiogroup" onKeyDown={handleKeyDown}>
                {options.map((option: ButtonRadioGroupOption<T>, index: number) => {
                const isSelected = option.value === value;
                return (<SegmentButtonRadio ref={saveRef(index)} key={option.value} isSelected={isSelected} isDisabled={option.isDisabled} disabledTooltipText={option.disabledTooltipText} isStretched={isStretched} tabIndex={getTabIndex(isSelected, index)} onClick={() => onChange(option.value)} services={services} size={size}>
                            {option.label}
                        </SegmentButtonRadio>);
            })}
            </ButtonSegmentGroupPresentation>);
    }
    return (<ButtonGroup aria-labelledby={id} className={cx("ButtonRadioGroup", className)} tabIndex={-1} role="radiogroup" onKeyDown={handleKeyDown}>
            {options.map((option: ButtonRadioGroupOption<T>, index: number) => {
            const isSelected = option.value === value;
            return (<ButtonRadio ref={saveRef(index)} key={option.value} isSelected={isSelected} isDisabled={option.isDisabled} disabledTooltipText={option.disabledTooltipText} isStretched={isStretched} tabIndex={getTabIndex(isSelected, index)} onClick={() => onChange(option.value)} services={services} isInverse={isInverse} size={size}>
                        {option.label}
                    </ButtonRadio>);
        })}
        </ButtonGroup>);
};
ButtonRadioGroup.displayName = "ButtonRadioGroup";
