import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { DismissibleMessageBanner } from "asana/web/ui/banner/dismissible_message_banner";
import { PrimaryDangerButton } from "asana/web/ui/buttons/primary_danger_button";
import { PrimaryUpsellButton } from "asana/web/ui/buttons/primary_upsell_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { AlertIcon } from "asana/web/ui/icons/alert_icon";
import { CheckCircleIcon } from "asana/web/ui/icons/check_circle_icon";
import { FlagIcon } from "asana/web/ui/icons/flag_icon";
import { InfoIcon } from "asana/web/ui/icons/info_icon";
import { InfoMiniIcon } from "asana/web/ui/icons/info_mini_icon";
import { MegaphoneIcon } from "asana/web/ui/icons/megaphone_icon";
import { PremiumSmallIcon } from "asana/web/ui/icons/premium_small_icon";
import { DangerLink } from "asana/web/ui/link/danger_link";
import { SecondaryLink } from "asana/web/ui/link/secondary_link";
import { UpsellLink } from "asana/web/ui/link/upsell_link";
import * as ExampleComponentRegistry from "luna/web/testing/examples/example_component_registry";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DismissibleMessageBanner",
    category: "Sol banners",
    containerDisplay: ExampleComponentRegistry.ContainerDisplay.FlexColumn,
}, s => s.install(uiServiceSet), t => {
    suite("Sentiments/Styles", () => {
        example("Default", () => {
            return (<DismissibleMessageBanner sentiment="default" icon={<InfoIcon />} message={<>
                                Default banner with{" "}
                                <SecondaryLink href="" services={t.services}>
                                    link
                                </SecondaryLink>
                            </>} services={t.services} onDismiss={() => { }} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>}/>);
        });
        example("Warning", () => {
            return (<DismissibleMessageBanner sentiment="warning" icon={<AlertIcon />} message={<>
                                Warning banner with{" "}
                                <SecondaryLink href="" services={t.services}>
                                    link
                                </SecondaryLink>
                            </>} services={t.services} onDismiss={() => { }} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>}/>);
        });
        example("Upsell", () => {
            return (<DismissibleMessageBanner sentiment="upsell" icon={<PremiumSmallIcon />} message={<>
                                Upsell banner with{" "}
                                <UpsellLink href="" services={t.services}>
                                    link
                                </UpsellLink>
                            </>} button={<PrimaryUpsellButton services={t.services} size="medium">
                                Button
                            </PrimaryUpsellButton>} services={t.services} onDismiss={() => { }}/>);
        });
        example("Danger", () => {
            return (<DismissibleMessageBanner sentiment="danger" icon={<FlagIcon />} message={<>
                                Error banner with{" "}
                                <DangerLink href="" services={t.services} alwaysUnderline>
                                    link
                                </DangerLink>
                            </>} button={<PrimaryDangerButton services={t.services} size="medium">
                                Button
                            </PrimaryDangerButton>} services={t.services} onDismiss={() => { }}/>);
        });
        example("Success", () => {
            return (<DismissibleMessageBanner sentiment="success" icon={<CheckCircleIcon />} message={<>
                                Success banner with{" "}
                                <SecondaryLink href="" services={t.services}>
                                    link
                                </SecondaryLink>
                            </>} services={t.services} onDismiss={() => { }} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>}/>);
        });
        example("Beta", () => {
            return (<DismissibleMessageBanner sentiment="beta" icon={<MegaphoneIcon />} message={<>
                                Beta banner with{" "}
                                <SecondaryLink href="" services={t.services}>
                                    link
                                </SecondaryLink>
                            </>} services={t.services} onDismiss={() => { }} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>}/>);
        });
    });
    suite("Alignment", () => {
        example("Left-aligned", () => {
            return (<DismissibleMessageBanner align="start" className="DismissibleMessageBannerExamples-alignmentExample" sentiment="default" icon={<FlagIcon />} message={<>
                                {"Left-aligned message with "}
                                <SecondaryLink href="" services={t.services}>
                                    link
                                </SecondaryLink>
                            </>} services={t.services} onDismiss={() => { }} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>}/>);
        });
        example("Center-aligned", () => {
            return (<DismissibleMessageBanner className="DismissibleMessageBannerExamples-alignmentExample" align="center" icon={<FlagIcon />} sentiment="danger" message={<>
                                {"Center-aligned message with "}
                                <DangerLink href="" services={t.services} alwaysUnderline>
                                    link
                                </DangerLink>
                            </>} services={t.services} onDismiss={() => { }} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>}/>);
        });
        example("Space-between", () => {
            return (<DismissibleMessageBanner className="DismissibleMessageBannerExamples-alignmentExample" sentiment="warning" icon={<FlagIcon />} message={<>
                                {"Space-between message with "}
                                <SecondaryLink href="" services={t.services} alwaysUnderline>
                                    link
                                </SecondaryLink>
                            </>} services={t.services} onDismiss={() => { }} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>}/>);
        });
    });
    suite("Small size", () => {
        example("Small with a second button", () => {
            return (<DismissibleMessageBanner size="small" sentiment="warning" message="I'm a message banner you can dismiss" icon={<InfoMiniIcon />} services={t.services} onDismiss={() => { }} button={<SecondaryButton services={t.services} size="small">
                                Button
                            </SecondaryButton>}/>);
        });
    });
});
