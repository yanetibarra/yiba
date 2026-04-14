import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { StorytellingIllustrationComponent } from "asana/web/ui/illustrations/story_telling/internal/storytelling_illustration";
import { DesignTokenThemeOverrideRegion } from "asana/web/ui/scss/tokens/theme_override_region/design_token_theme_override_region";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { BlockText } from "asana/web/ui/typography/block_text";
import { Heading, type HeadingAs } from "asana/web/ui/typography/heading";
import React from "react";
export type EmptyStateProps = {
    StorytellingIllustrationComponent: StorytellingIllustrationComponent;
    heading: string;
    headingAs?: HeadingAs;
    subHeading?: React.ReactNode;
    buttons?: React.ReactElement<{
        className?: string;
    }>[];
    isInverse?: boolean;
    services: UiServiceSet;
};
export const EmptyState: React.FC<EmptyStateProps> = ({ StorytellingIllustrationComponent, heading, headingAs = "h4", subHeading, buttons, isInverse, services, }: EmptyStateProps) => {
    return (<VStack className={withHighlightSol("EmptyState")} justify="start" align="center" gap="spacing-32">
            {isInverse ? (<DesignTokenThemeOverrideRegion darkModeSetting="dark" services={services}>
                    
                    <div>
                        <StorytellingIllustrationComponent width="sizing-160" services={services}/>
                    </div>
                </DesignTokenThemeOverrideRegion>) : (<StorytellingIllustrationComponent width="sizing-160" services={services}/>)}
            <VStack justify="start" align="center" gap="spacing-8" data-testid="EmptyStateText">
                {React.isValidElement(heading) && heading.type === Heading ? (heading) : (<Heading align="center" level="h4" color={isInverse ? "inverse" : undefined} as={headingAs}>
                        {heading}
                    </Heading>)}
                {subHeading && (<BlockText align="center" color={isInverse ? "inverse" : undefined} size="medium">
                        {subHeading}
                    </BlockText>)}
            </VStack>
            {buttons && (<HStack className="EmptyState-ctaButtons" justify="start" align="center" gap="spacing-8">
                    {buttons}
                </HStack>)}
        </VStack>);
};
EmptyState.displayName = "EmptyState";
