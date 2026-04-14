import { Spacing, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { useDrawerStepper } from "asana/web/ui/drawers/drawer_steps_context_provider";
import { DrawerFadeSwitchAnimation } from "asana/web/ui/drawers/presentation/drawer_fade_switch_animation";
import { HStack } from "asana/web/ui/stack/h_stack";
import { makeSpacer } from "asana/web/ui/stack/h_stack";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import { useOnValueChange } from "luna/web/react/use_on_value_change";
import React from "react";
export interface DrawerSteppableFooterProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    steps: Record<string, () => React.ReactNode>;
}
export const DrawerSteppableFooter: React.ForwardRefComponent<HTMLDivElement, DrawerSteppableFooterProps> = pureComponent(React.forwardRef<HTMLDivElement, DrawerSteppableFooterProps>(({ steps, className, ...domProps }, ref) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    const stepper = useDrawerStepper();
    const { currentStep } = stepper.transitionInfo;
    const hasFooterForStep = React.useCallback((step: string | null): boolean => {
        return step !== null && steps[step] !== undefined;
    }, [steps]);
    const [displayStep, setDisplayStep] = React.useState(currentStep);
    const [isRowVisible, setIsRowVisible] = React.useState(hasFooterForStep(currentStep));
    useOnValueChange(currentStep, (prev, curr) => {
        if (curr === null) {
            return;
        }
        const hasFooterPrev = hasFooterForStep(prev);
        const hasFooterCurr = hasFooterForStep(curr);
        if (hasFooterPrev) {
            setIsRowVisible(false);
        }
        else {
            setDisplayStep(curr);
            setIsRowVisible(hasFooterCurr);
        }
    });
    const handleRowExited = React.useCallback(() => {
        const hasFooterCurr = hasFooterForStep(currentStep);
        setDisplayStep(currentStep);
        setIsRowVisible(hasFooterCurr);
    }, [currentStep, hasFooterForStep]);
    return (<HStack {...domProps} ref={ref} align="center" justify="end" className={cx("DrawerSteppableFooter", {
            "DrawerSteppableFooter--spacingSmall": solPlaygroundTuningContext?.spacing === Spacing.Small,
            "DrawerSteppableFooter--spacingLarge": solPlaygroundTuningContext?.spacing === Spacing.Large,
        }, !hasFooterForStep(displayStep) && "DrawerSteppableFooter--hidden", className)}>
                    <DrawerFadeSwitchAnimation isVisible={isRowVisible} onExited={handleRowExited}>
                        <HStack align="center" gap="spacing-8" justify="end" className={makeSpacer("DrawerSteppableFooter-row")}>
                            {displayStep && steps[displayStep]?.()}
                        </HStack>
                    </DrawerFadeSwitchAnimation>
                </HStack>);
}));
DrawerSteppableFooter.displayName = "DrawerSteppableFooter";
