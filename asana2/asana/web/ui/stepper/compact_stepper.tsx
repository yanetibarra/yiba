import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { HiddenLinkButton } from "asana/web/ui/link/link_button/hidden_link_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { BlockText } from "asana/web/ui/typography/block_text";
import { Typography } from "asana/web/ui/typography/typography";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type CompactStepperStep = {
    title: string;
    isDisabled?: boolean;
    isOptional?: boolean;
    onClick: () => void;
};
export interface CompactStepperProps {
    activeStepIndex: number;
    className?: string;
    isLoading?: boolean | null;
    services: UiServiceSet;
    steps: CompactStepperStep[];
}
export const CompactStepper: React.FC<CompactStepperProps> = ({ className, activeStepIndex, steps, services, }) => {
    return (<div className={withHighlightSol(cx("CompactStepper", className))}>
            <div className={cx({
            [`CompactStepper-progressIndicator--activeStepIndex${activeStepIndex}`]: activeStepIndex > 0,
        }, "CompactStepper-progressIndicator", `CompactStepper-progressIndicator--numSteps${steps.length - 1}`)} aria-hidden>
                <div className="CompactStepper-progressIndicatorNumbers">
                    {steps.map((step: CompactStepperStep, index: number) => {
            return (<BlockText className="CompactStepper-progressIndicatorNumber" align="center" size="medium" key={`CompactStepper-progressIndicatorNumbers-${index}`}>
                                {index + 1}
                            </BlockText>);
        })}
                </div>
            </div>
            <ol className="CompactStepper-list">
                {steps.map((step: CompactStepperStep, index: number) => {
            const isCurrentStep = activeStepIndex === index;
            const isDisabled = !!step.isDisabled;
            const optionalText = !!step.isOptional ? (<BlockText className="CompactStepper-optionalText" size="small" color="weak">
                            {services.localization.tx("Optional [adj]")}
                        </BlockText>) : null;
            return (<li className="CompactStepper-listItem" key={`CompactStepper-${index}`}>
                            <Typography size="medium">
                                <HiddenLinkButton className="CompactStepper-stepTitle" textColor={isCurrentStep ? "default" : "darkGray1"} onClick={step.onClick} isDisabled={isDisabled} services={services}>
                                    {step.title}
                                </HiddenLinkButton>
                                {optionalText}
                            </Typography>
                        </li>);
        })}
            </ol>
        </div>);
};
CompactStepper.displayName = "CompactStepper";
