import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { DrawerStepKey } from "asana/web/services/drawer_service";
import { stepForwardDuration, stepBackwardDuration, } from "asana/web/ui/drawers/constants/drawer_constants";
import { useDrawerStepper } from "asana/web/ui/drawers/drawer_steps_context_provider";
import { DrawerContentBorder } from "asana/web/ui/drawers/presentation/drawer_content_border";
import { DrawerStepScrollable, type CanScroll, } from "asana/web/ui/drawers/presentation/drawer_step_scrollable";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
import { CSSTransition, TransitionGroup } from "react-transition-group";
type DrawerSteps = Record<DrawerStepKey, () => React.ReactElement>;
export interface DrawerSteppableContentProps {
    className?: string;
    services: UiServiceSet;
    steps: DrawerSteps;
}
export const DrawerSteppableContent: React.FC<DrawerSteppableContentProps> = pureComponent(({ services, className, steps }) => {
    const { transitionInfo: { direction, currentStep }, } = useDrawerStepper();
    const [isScrolledToTop, setIsScrolledToTop] = React.useState(true);
    const [isScrolledToBottom, setIsScrolledToBottom] = React.useState(true);
    const handleScrollableChange = React.useCallback((canScroll: CanScroll) => {
        setIsScrolledToTop(!canScroll.up);
        setIsScrolledToBottom(!canScroll.down);
    }, []);
    const stepKeys = [currentStep].filter(stepKey => stepKey !== null);
    return (<DrawerContentBorder isTopVisible={isScrolledToTop} isBottomVisible={isScrolledToBottom} className={withHighlightSol(cx("DrawerSteppableContent", direction && `DrawerSteppableContent--${direction}Stepper`, className), { type: "core" })}>
                <TransitionGroup>
                    {stepKeys.map(stepKey => (<CSSTransition key={stepKey} appear timeout={{ enter: stepForwardDuration, exit: stepBackwardDuration }} classNames={{
                enter: "DrawerSteppableContent-step--enter",
                enterActive: "DrawerSteppableContent-step--enterActive",
                exit: "DrawerSteppableContent-step--exit",
                exitActive: "DrawerSteppableContent-step--exitActive",
            }} mountOnEnter unmountOnExit>
                            
                            <div className="DrawerSteppableContent-step">
                                <DrawerStepScrollable key={stepKey} services={services} children={steps[stepKey]()} onChange={handleScrollableChange}/>
                            </div>
                        </CSSTransition>))}
                </TransitionGroup>
            </DrawerContentBorder>);
});
DrawerSteppableContent.displayName = "DrawerSteppableContent";
