import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { EmptyStateCta } from "asana/web/ui/empty_state/empty_state_cta";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    category: "Sol empty states",
    name: "EmptyStateCta",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    example("with a button", () => {
        return (<EmptyStateCta heading="There isn't anything here" subHeading="But maybe there is something somewhere else" buttons={[
                <PrimaryButton key="secondary" services={t.services}>
                            Try again
                        </PrimaryButton>,
            ]} services={t.services}/>);
    });
    example("with two buttons", () => {
        return (<EmptyStateCta heading="There isn't anything here" subHeading="But maybe there is something somewhere else" buttons={[
                <SecondaryButton key="secondary" services={t.services}>
                            Go back
                        </SecondaryButton>,
                <PrimaryButton key="primary" services={t.services}>
                            Try again
                        </PrimaryButton>,
            ]} services={t.services}/>);
    });
    example("headline only", () => {
        return (<EmptyStateCta heading="No results match your search" buttons={[
                <SecondaryButton key="secondary" services={t.services}>
                            Edit search
                        </SecondaryButton>,
            ]} services={t.services}/>);
    });
    example("headline and subheading", () => {
        return (<EmptyStateCta heading="No results match your search" subHeading="Try being less specific or using different keywords" buttons={[
                <SecondaryButton key="secondary" services={t.services}>
                            Edit search
                        </SecondaryButton>,
            ]} services={t.services}/>);
    });
});
