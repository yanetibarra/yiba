import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { DeprecatedEmptyState } from "asana/web/ui/empty_state/deprecated_empty_state";
import { DeprecatedSceneIllustrations } from "asana/web/ui/illustrations/deprecated_scene_illustrations";
import { DeprecatedSpotIllustrations } from "asana/web/ui/illustrations/deprecated_spot_illustrations";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    category: "Sol empty states",
    name: "DeprecatedEmptyState",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    example("small, with two buttons", () => {
        return (<DeprecatedEmptyState size="small" illustrationElement={<DeprecatedSceneIllustrations.AsanaZoomLogoComputerPlants />} heading="There isn't anything here" subHeading="But maybe there is something somewhere else" buttons={[
                <SecondaryButton key="secondary" services={t.services}>
                            Go back
                        </SecondaryButton>,
                <PrimaryButton key="primary" services={t.services}>
                            Try again
                        </PrimaryButton>,
            ]} services={t.services}/>);
    });
    example("small, with spot illustration", () => {
        return (<DeprecatedEmptyState size="small" illustrationElement={<DeprecatedSpotIllustrations.ComputerWithShield />} heading="There isn't anything here" subHeading="But maybe there is something somewhere else" buttons={[
                <SecondaryButton key="secondary" services={t.services}>
                            Go back
                        </SecondaryButton>,
                <PrimaryButton key="primary" services={t.services}>
                            Try again
                        </PrimaryButton>,
            ]} services={t.services}/>);
    });
    example("medium, with a button", () => {
        return (<DeprecatedEmptyState size="medium" illustrationElement={<DeprecatedSceneIllustrations.AsanaLogoComputerPlants />} heading="There isn't anything here" subHeading="But maybe there is something somewhere else" buttons={[
                <PrimaryButton key="primary" services={t.services}>
                            Try again
                        </PrimaryButton>,
            ]} services={t.services}/>);
    });
    example("medium, with two buttons", () => {
        return (<DeprecatedEmptyState size="medium" illustrationElement={<DeprecatedSceneIllustrations.AsanaLogoComputerPlants />} heading="There isn't anything here" subHeading="But maybe there is something somewhere else" buttons={[
                <SecondaryButton key="secondary" services={t.services}>
                            Go back
                        </SecondaryButton>,
                <PrimaryButton key="primary" services={t.services}>
                            Try again
                        </PrimaryButton>,
            ]} services={t.services}/>);
    });
    example("large, with two buttons", () => {
        return (<DeprecatedEmptyState size="large" illustrationElement={<DeprecatedSceneIllustrations.AsanaLogoComputerPlants />} heading="There isn't anything here" subHeading="But maybe there is something somewhere else" buttons={[
                <SecondaryButton key="secondary" services={t.services}>
                            Go back
                        </SecondaryButton>,
                <PrimaryButton key="primary" services={t.services}>
                            Try again
                        </PrimaryButton>,
            ]} services={t.services}/>);
    });
    example("medium illustration", () => {
        return (<DeprecatedEmptyState size="medium" illustrationElement={<DeprecatedSceneIllustrations.AsanaLogoComputerPlants />} heading="We couldn't find any results" subHeading="Explanation text would go here" services={t.services}/>);
    });
    example("large illustration", () => {
        return (<DeprecatedEmptyState size="large" illustrationElement={<DeprecatedSceneIllustrations.AsanaLogoComputerPlants />} heading="Something happened, and now there's a big message!" subHeading="Text saying what happened will go here. Maybe text saying what to do next, too." services={t.services}/>);
    });
    example("medium, with lots of text", () => {
        return (<DeprecatedEmptyState size="medium" illustrationElement={<DeprecatedSceneIllustrations.AsanaLogoComputerPlants />} heading={loremIpsum({ sentenceCount: 1 })} subHeading={loremIpsum({ sentenceCount: 3 })} services={t.services}/>);
    });
    example("large, with lots of text", () => {
        return (<DeprecatedEmptyState size="large" illustrationElement={<DeprecatedSceneIllustrations.AsanaLogoComputerPlants />} heading={loremIpsum({ sentenceCount: 1 })} subHeading={loremIpsum({ sentenceCount: 3 })} services={t.services}/>);
    });
});
