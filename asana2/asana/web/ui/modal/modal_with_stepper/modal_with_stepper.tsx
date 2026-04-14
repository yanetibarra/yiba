import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { ModalFooter } from "asana/web/ui/modal/modal_core/modal_footer";
import type { ModalMessageBannerProps } from "asana/web/ui/modal/modal_core/modal_message_banner";
import type { ModalMessageBannerWithButtonProps } from "asana/web/ui/modal/modal_core/modal_message_banner_with_button";
import { ModalWrapper } from "asana/web/ui/modal/modal_core/modal_wrapper";
import type { ModalStepperProps } from "asana/web/ui/modal/modal_with_stepper/modal_stepper";
import type { ModalWithStepperContentProps } from "asana/web/ui/modal/modal_with_stepper/modal_with_stepper_content";
import { ModalWithStepperHeader } from "asana/web/ui/modal/modal_with_stepper/modal_with_stepper_header";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import cx from "asana/web/ui/util/class_names";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
import { CSSTransition, TransitionGroup } from "react-transition-group";
export type ModalWithStepperPrimaryButtonProps = {
    isDisabled?: boolean;
    label?: string;
    onClick: () => void;
};
export type ModalWithStepperBanner = React.ReactElement<ModalMessageBannerProps | ModalMessageBannerWithButtonProps>;
export interface ModalWithStepperProps {
    activeStepIndex: number;
    banner?: ModalWithStepperBanner;
    footerContent?: React.ReactNode;
    className?: string;
    headingText: React.ReactNode;
    isLoading?: boolean;
    onBack?: () => void;
    onDismiss?: () => void;
    onBackgroundClick?: () => void;
    secondaryButtonLabel?: string;
    primaryButtonProps: ModalWithStepperPrimaryButtonProps;
    services: UiServiceSet;
    stepContent: React.ReactElement<ModalWithStepperContentProps>;
    stepper: React.ReactElement<ModalStepperProps>;
}
export const ModalWithStepper: React.FC<ModalWithStepperProps> = (props: ModalWithStepperProps) => {
    const headingId = `ModalWithStepper-heading${UniqueId.claim()}`;
    const isLoading = !!props.isLoading;
    return (<ModalWrapper className={cx("ModalWithStepper", props.className)} headingId={headingId} isLoading={isLoading} onDismiss={props.onDismiss} onBackgroundClick={props.onBackgroundClick} size="large" services={props.services}>
            <ModalWithStepperHeader headingId={headingId} headingText={props.headingText} isLoading={isLoading} onBack={props.onBack} onDismiss={props.onDismiss} services={props.services}/>
            <HStack align="stretch" className="ModalWithStepper-structure" justify="start">
                {props.stepper}
                <VStack align="stretch" className="ModalWithStepper-step" justify="space-between">
                    {props.banner ?? null}
                    <TransitionGroup className={cx("ModalWithStepper-transitionGroup")} appear enter exit>
                        <CSSTransition key={props.activeStepIndex} classNames={{
            enterDone: "ModalWithStepper-activeStep--visible",
        }} timeout={{
            enter: 400,
            exit: 0,
        }}>
                            <HStack align="start" className="ModalWithStepper-activeStep" justify="start">
                                {props.stepContent}
                            </HStack>
                        </CSSTransition>
                        <ModalFooter primaryButton={<PrimaryButton {...props.primaryButtonProps} services={props.services}>
                                    {props.primaryButtonProps.label ??
                props.services.localization.tx("Continue")}
                                </PrimaryButton>} secondaryButton={props.onDismiss ? (<SecondaryButton onClick={props.onDismiss} services={props.services}>
                                        {props.secondaryButtonLabel ??
                props.services.localization.tx("Cancel [verb]")}
                                    </SecondaryButton>) : undefined} content={props.footerContent} isLoading={isLoading} isBorderHidden={false} size="small" services={props.services}/>
                    </TransitionGroup>
                </VStack>
            </HStack>
        </ModalWrapper>);
};
ModalWithStepper.displayName = "ModalWithStepper";
