import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { InversePrimaryButton } from "asana/web/ui/buttons/inverse_primary_button";
import { InverseSecondaryButton } from "asana/web/ui/buttons/inverse_secondary_button";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { EmptyState } from "asana/web/ui/empty_state/empty_state";
import { AccessBrickwallStorytellingIllustration } from "asana/web/ui/illustrations/story_telling/assets/access_brickwall_storytelling_illustration/access_brickwall_storytelling_illustration";
import { AiMagicStorytellingIllustration } from "asana/web/ui/illustrations/story_telling/assets/ai_magic_storytelling_illustration/ai_magic_storytelling_illustration";
import { HStack } from "asana/web/ui/stack/h_stack";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    category: "Sol empty states",
    name: "EmptyState",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<EmptyState StorytellingIllustrationComponent={AiMagicStorytellingIllustration} heading="There isn't anything here" subHeading={loremIpsum({ sentenceCount: 2 })} services={t.services}/>);
    });
    example("with a button", () => {
        return (<EmptyState StorytellingIllustrationComponent={AiMagicStorytellingIllustration} heading="There isn't anything here" subHeading={loremIpsum({ sentenceCount: 2 })} buttons={[
                <PrimaryButton key="primary" services={t.services}>
                            Try again
                        </PrimaryButton>,
            ]} services={t.services}/>);
    });
    example("with two buttons", () => {
        return (<EmptyState StorytellingIllustrationComponent={AiMagicStorytellingIllustration} heading="There isn't anything here" subHeading={loremIpsum({ sentenceCount: 2 })} buttons={[
                <SecondaryButton key="secondary" services={t.services}>
                            Go back
                        </SecondaryButton>,
                <PrimaryButton key="primary" services={t.services}>
                            Try again
                        </PrimaryButton>,
            ]} services={t.services}/>);
    });
    example("with no subheading", () => {
        return (<EmptyState StorytellingIllustrationComponent={AiMagicStorytellingIllustration} heading={loremIpsum({ sentenceCount: 1 })} services={t.services}/>);
    });
    example("with lots of text", () => {
        return (<EmptyState StorytellingIllustrationComponent={AiMagicStorytellingIllustration} heading={loremIpsum({ sentenceCount: 2 })} subHeading={loremIpsum({ sentenceCount: 3 })} services={t.services}/>);
    });
    example("with little text", () => {
        return (<EmptyState StorytellingIllustrationComponent={AiMagicStorytellingIllustration} heading="There isn't anything here" subHeading="But maybe there could be if you try again" services={t.services} buttons={[
                <SecondaryButton key="secondary" services={t.services}>
                            Go back
                        </SecondaryButton>,
                <PrimaryButton key="primary" services={t.services}>
                            Try again
                        </PrimaryButton>,
            ]}/>);
    });
    example("as an h2", () => {
        return (<EmptyState StorytellingIllustrationComponent={AiMagicStorytellingIllustration} heading="I'm an h2 semantically" headingAs="h2" subHeading="But I still have the presentation of an h4" services={t.services}/>);
    });
    example("with a different StorytellingIllustration", () => {
        return (<EmptyState StorytellingIllustrationComponent={AccessBrickwallStorytellingIllustration} heading="There isn't anything here" subHeading={loremIpsum({ sentenceCount: 2 })} buttons={[
                <SecondaryButton key="secondary" services={t.services}>
                            Go back
                        </SecondaryButton>,
                <PrimaryButton key="primary" services={t.services}>
                            Try again
                        </PrimaryButton>,
            ]} services={t.services}/>);
    });
    example("inverse (on an always-dark background)", () => {
        return (<HStack className="EmptyStateExamples-inverseCanvas">
                    <EmptyState StorytellingIllustrationComponent={AccessBrickwallStorytellingIllustration} heading="There isn't anything here" subHeading={loremIpsum({ sentenceCount: 2 })} buttons={[
                <InverseSecondaryButton key="secondary" services={t.services}>
                                Go back
                            </InverseSecondaryButton>,
                <InversePrimaryButton key="primary" services={t.services}>
                                Try again
                            </InversePrimaryButton>,
            ]} isInverse services={t.services}/>
                </HStack>);
    });
});
