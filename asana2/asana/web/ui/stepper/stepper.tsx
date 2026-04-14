import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { HiddenLinkButton } from "asana/web/ui/link/link_button/hidden_link_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { BlockText } from "asana/web/ui/typography/block_text";
import { Typography } from "asana/web/ui/typography/typography";
import cx from "asana/web/ui/util/class_names";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export type StepperStep = {
    title: string;
    description?: string;
    isDisabled?: boolean;
    isOptional?: boolean;
    onClick: () => void;
};
export interface StepperProps {
    activeStepIndex: number;
    className?: string;
    isLoading?: boolean | null;
    services: UiServiceSet;
    steps: StepperStep[];
}
export const Stepper: React.FC<StepperProps> = ({ className, activeStepIndex, steps, services, }) => {
    return (<div className={withHighlightSol(cx("Stepper", className))}>
            <div className={cx({
            [`Stepper-progressIndicator--activeStepIndex${activeStepIndex}`]: activeStepIndex > 0,
        }, "Stepper-progressIndicator", `Stepper-progressIndicator--numSteps${steps.length - 1}`)} aria-hidden>
                <div className="Stepper-progressIndicatorNumbers">
                    {steps.map((step: StepperStep, index: number) => {
            return (<BlockText className="Stepper-progressIndicatorNumber" align="center" size="medium" key={`Stepper-progressIndicatorNumbers-${index}`}>
                                {index + 1}
                            </BlockText>);
        })}
                </div>
            </div>
            <ol className="Stepper-list">
                {steps.map((step: StepperStep, index: number) => {
            const isCurrentStep = activeStepIndex === index;
            const isDisabled = !!step.isDisabled;
            const optionalText = !!step.isOptional ? (<BlockText className="Stepper-optionalText" size="small" color="weak">
                            {services.localization.tx("Optional [adj]")}
                        </BlockText>) : null;
            const descriptionId = !!step.description
                ? `Stepper-description${UniqueId.claim()}`
                : undefined;
            const description = !!step.description ? (<BlockText id={descriptionId} className="Stepper-descriptionText" size="small" color="weak">
                            {step.description}
                        </BlockText>) : null;
            return (<li className="Stepper-listItem" key={`Stepper-${index}`} aria-describedby={descriptionId}>
                            <Typography size="medium">
                                <HiddenLinkButton className="Stepper-stepTitle" textColor={isCurrentStep ? "default" : "darkGray1"} onClick={step.onClick} isDisabled={isDisabled} services={services}>
                                    {step.title}
                                </HiddenLinkButton>
                                {optionalText}
                                {description}
                            </Typography>
                        </li>);
        })}
            </ol>
        </div>);
};
Stepper.displayName = "Stepper";
