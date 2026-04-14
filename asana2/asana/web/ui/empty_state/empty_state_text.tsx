import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { BlockText } from "asana/web/ui/typography/block_text";
import { Heading } from "asana/web/ui/typography/heading";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface EmptyStateTextProps {
    className?: string;
    heading: React.ReactNode;
    subHeading?: React.ReactNode | null;
    services: UiServiceSet;
}
export const EmptyStateText: React.FC<EmptyStateTextProps> = ({ className, heading, subHeading, services, }) => {
    return (<VStack className={withHighlightSol(cx("EmptyStateText", className))} justify="start" align="center" gap="spacing-8" data-testid="EmptyStateText">
            <Heading className="EmptyStateText-heading" align="center" level="h4" color="default">
                {heading}
            </Heading>
            {subHeading && (<BlockText align="center" size="medium" color="default">
                    {subHeading}
                </BlockText>)}
        </VStack>);
};
EmptyStateText.displayName = "EmptyStateText";
