import { AnimationDurations, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { stepOpacityBackwardDuration, stepOpacityBackwardDurationFast, stepOpacityForwardDuration, stepOpacityForwardDurationFast, } from "asana/web/ui/drawers/constants/drawer_constants";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
import { CSSTransition } from "react-transition-group";
export type DrawerFadeSwitchAnimationChild = React.ReactElement<{
    className?: string;
}>;
interface DrawerFadeSwitchAnimationProps {
    isVisible: boolean;
    onEntered?: () => void;
    onExited: () => void;
    children: DrawerFadeSwitchAnimationChild;
}
export const DrawerFadeSwitchAnimation: React.FC<DrawerFadeSwitchAnimationProps> = pureComponent(({ isVisible, onEntered, onExited, children }) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    const isPlaygroundFastAnimationEnabled = (solPlaygroundTuningContext?.animationDurations ?? AnimationDurations.Off) ===
        AnimationDurations.Fast;
    const enterDuration = isPlaygroundFastAnimationEnabled
        ? stepOpacityForwardDurationFast
        : stepOpacityForwardDuration;
    const exitDuration = isPlaygroundFastAnimationEnabled
        ? stepOpacityBackwardDurationFast
        : stepOpacityBackwardDuration;
    return (<CSSTransition in={isVisible} timeout={{ enter: enterDuration, exit: exitDuration }} mountOnEnter unmountOnExit onExited={onExited} onEntered={onEntered} classNames={{
            enter: "DrawerFadeSwitchAnimation--enter",
            enterActive: "DrawerFadeSwitchAnimation--enterActive",
            exit: "DrawerFadeSwitchAnimation--exit",
            exitActive: "DrawerFadeSwitchAnimation--exitActive",
        }}>
                {React.cloneElement(children, {
            className: cx(children.props.className, "DrawerFadeSwitchAnimation"),
        })}
            </CSSTransition>);
});
DrawerFadeSwitchAnimation.displayName = "DrawerFadeSwitchAnimation";
