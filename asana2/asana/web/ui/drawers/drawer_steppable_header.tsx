import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Spacing, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { DrawerHeading } from "asana/web/ui/drawers/drawer_heading";
import { useDrawerStepper } from "asana/web/ui/drawers/drawer_steps_context_provider";
import { DrawerFadeSwitchAnimation } from "asana/web/ui/drawers/presentation/drawer_fade_switch_animation";
import { useDrawerStateContext } from "asana/web/ui/drawers/state/drawer_state_context";
import { ArrowLeftIcon } from "asana/web/ui/icons/arrow_left_icon";
import { CloseIcon } from "asana/web/ui/icons/close_icon";
import { HStack, makeSpacer } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import { useOnValueChange } from "luna/web/react/use_on_value_change";
import React from "react";
type DrawerSteps = Record<string, {
    title: string;
    preventDefaultFocus?: boolean;
}>;
export interface DrawerSteppableHeaderProps {
    className?: string;
    services: UiServiceSet;
    steps: DrawerSteps;
}
export interface DrawerSteppableHeaderHandle {
    focusDefaultElement: () => void;
}
export const DrawerSteppableHeader: React.ForwardRefComponent<DrawerSteppableHeaderHandle, DrawerSteppableHeaderProps> = pureComponent(React.forwardRef<DrawerSteppableHeaderHandle, DrawerSteppableHeaderProps>(({ steps, services, className }, ref) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    const { tx } = services.localization;
    const state = useDrawerStateContext();
    const stepper = useDrawerStepper();
    const { currentStep } = stepper.transitionInfo;
    const backButtonRef = React.useRef<ButtonElement>(null);
    const closeButtonRef = React.useRef<ButtonElement>(null);
    const domRef = React.useRef<HTMLDivElement>(null);
    const focusDefaultElement = React.useCallback(() => {
        if (backButtonRef.current) {
            backButtonRef.current.focus();
        }
        else if (closeButtonRef.current) {
            closeButtonRef.current.focus();
        }
    }, []);
    React.useImperativeHandle(ref, () => ({ focusDefaultElement }), [focusDefaultElement]);
    const [displayStep, setDisplayStep] = React.useState(currentStep);
    const [isRowVisible, setIsRowVisible] = React.useState(true);
    useOnValueChange(currentStep, (prev, curr) => {
        if (prev === null) {
            setDisplayStep(currentStep);
            return;
        }
        if (curr === null) {
            return;
        }
        setIsRowVisible(false);
    });
    const handleOnExited = React.useCallback(() => {
        setDisplayStep(currentStep);
        setIsRowVisible(true);
    }, [currentStep]);
    const handleClickClose = React.useCallback(() => {
        state.hide();
    }, [state]);
    const handleClickBack = React.useCallback(() => {
        stepper.back();
    }, [stepper]);
    const handleOnEntered = React.useCallback((preventDefaultFocus?: boolean) => {
        if (preventDefaultFocus) {
            return;
        }
        focusDefaultElement();
    }, [focusDefaultElement]);
    const preventDefaultFocusForStep = (displayStep && steps[displayStep]?.preventDefaultFocus) || false;
    return (<HStack className={withHighlightSol(cx("DrawerSteppableHeader", {
            "DrawerSteppableHeader--spacingSmall": solPlaygroundTuningContext?.spacing === Spacing.Small,
            "DrawerSteppableHeader--spacingLarge": solPlaygroundTuningContext?.spacing === Spacing.Large,
        }, className), {
            type: "core",
        })} align="center" ref={domRef}>
                    <DrawerFadeSwitchAnimation isVisible={isRowVisible} onExited={handleOnExited} onEntered={() => handleOnEntered(preventDefaultFocusForStep)}>
                        <HStack align="center" gap="spacing-8" className={makeSpacer("DrawerSteppableHeader-row")}>
                            {displayStep && !stepper.isRoot(displayStep) && (<SubtleIconButton ref={backButtonRef} icon={<ArrowLeftIcon />} aria-label={tx("Back [verb]")} onClick={handleClickBack} services={services}/>)}
                            {displayStep && (<DrawerHeading className={makeSpacer()} state={state} services={services}>
                                    {steps[displayStep].title}
                                </DrawerHeading>)}
                            {displayStep && stepper.isRoot(displayStep) && (<SubtleIconButton ref={closeButtonRef} icon={<CloseIcon />} aria-label={tx("Close [verb]")} onClick={handleClickClose} services={services}/>)}
                        </HStack>
                    </DrawerFadeSwitchAnimation>
                </HStack>);
}));
DrawerSteppableHeader.displayName = "DrawerSteppableHeader";
