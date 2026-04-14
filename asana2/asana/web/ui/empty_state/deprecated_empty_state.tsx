import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { EmptyStateCta } from "asana/web/ui/empty_state/empty_state_cta";
import type { DeprecatedIllustrationSize } from "asana/web/ui/illustrations/interfaces/illustration_sizes";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type DeprecatedEmptyStateIllustrationSize = Extract<DeprecatedIllustrationSize, "small" | "medium" | "large">;
export type DeprecatedEmptyStateIllustrationProps = {
    className?: string;
    size?: DeprecatedIllustrationSize | null;
};
export type DeprecatedEmptyStateProps = {
    className?: string;
    size: DeprecatedEmptyStateIllustrationSize;
    illustrationElement: React.ReactElement<DeprecatedEmptyStateIllustrationProps>;
    heading: React.ReactNode;
    subHeading?: React.ReactNode | null;
    buttons?: React.ReactElement<{
        className?: string;
    }>[] | null;
    services: UiServiceSet;
};
export const DeprecatedEmptyState: React.FC<DeprecatedEmptyStateProps> = ({ className, size, illustrationElement, heading, subHeading, buttons, services, }: DeprecatedEmptyStateProps) => {
    return (<VStack className={withHighlightSol(cx("DeprecatedEmptyState", className))} justify="start" align="center" gap="spacing-32" data-testid="DeprecatedEmptyState">
            {React.cloneElement(illustrationElement, {
            size,
        })}
            <EmptyStateCta className="DeprecatedEmptyState-cta" heading={heading} subHeading={subHeading} buttons={buttons} services={services}/>
        </VStack>);
};
DeprecatedEmptyState.displayName = "DeprecatedEmptyState";
