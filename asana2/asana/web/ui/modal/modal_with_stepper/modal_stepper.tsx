import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ModalPanel } from "asana/web/ui/modal/modal_core/modal_panel";
import { Stepper, type StepperStep } from "asana/web/ui/stepper/stepper";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type ModalStepperStep = StepperStep;
export interface ModalStepperProps {
    activeStepIndex: number;
    className?: string;
    isLoading?: boolean | null;
    services: UiServiceSet;
    steps: StepperStep[];
}
export const ModalStepper: React.FC<ModalStepperProps> = ({ className, isLoading, services, activeStepIndex, steps, }) => {
    return (<ModalPanel className={withHighlightSol(cx("ModalStepper", className))} services={services}>
            <Stepper isLoading={isLoading} services={services} activeStepIndex={activeStepIndex} steps={steps}/>
        </ModalPanel>);
};
ModalStepper.displayName = "ModalStepper";
