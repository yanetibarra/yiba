import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { EmptyStateText } from "asana/web/ui/empty_state/empty_state_text";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type EmptyStateCtaProps = {
    className?: string;
    heading: React.ReactNode;
    subHeading?: React.ReactNode | null;
    buttons?: React.ReactElement<{
        className?: string;
    }>[] | null;
    services: UiServiceSet;
};
export const EmptyStateCta: React.FC<EmptyStateCtaProps> = ({ className, heading, subHeading, services, buttons, }) => {
    return (<VStack className={withHighlightSol(cx("EmptyStateCta", className))} justify="start" align="center" gap="spacing-32">
            <EmptyStateText heading={heading} subHeading={subHeading} services={services}/>
            <HStack justify="start" align="center" gap="spacing-8">
                {buttons}
            </HStack>
        </VStack>);
};
EmptyStateCta.displayName = "EmptyStateCta";
