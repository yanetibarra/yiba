import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { MessageBannerStyle, DeprecatedMessageBanner, } from "asana/web/ui/banner/deprecated_message_banner";
import { DeprecatedMessageBannerStructure } from "asana/web/ui/banner/deprecated_message_banner_structure";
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
    name: "DeprecatedMessageBanner",
    category: "Sol banners",
    containerDisplay: ExampleComponentRegistry.ContainerDisplay.FlexColumn,
}, s => s.install(uiServiceSet), t => {
    suite("Sentiments/Styles", () => {
        example("Default", () => {
            return (<DeprecatedMessageBanner style={MessageBannerStyle.Default}>
                        <DeprecatedMessageBannerStructure icon={<InfoIcon />} size="medium" message={<>
                                    Default banner with{" "}
                                    <SecondaryLink href="" services={t.services}>
                                        link
                                    </SecondaryLink>
                                </>} button={<SecondaryButton services={t.services} size="medium">
                                    Button
                                </SecondaryButton>}/>
                    </DeprecatedMessageBanner>);
        });
        example("Warning", () => {
            return (<DeprecatedMessageBanner style={MessageBannerStyle.Warning}>
                        <DeprecatedMessageBannerStructure icon={<AlertIcon className=""/>} size="medium" message={<>
                                    Warning banner with{" "}
                                    <SecondaryLink href="" services={t.services}>
                                        link
                                    </SecondaryLink>
                                </>} button={<SecondaryButton services={t.services} size="medium">
                                    Button
                                </SecondaryButton>}/>
                    </DeprecatedMessageBanner>);
        });
        example("Upsell", () => {
            return (<DeprecatedMessageBanner style={MessageBannerStyle.Upsell}>
                        <DeprecatedMessageBannerStructure icon={<PremiumSmallIcon className=""/>} size="medium" message={<>
                                    Upsell banner with{" "}
                                    <UpsellLink href="" services={t.services}>
                                        link
                                    </UpsellLink>
                                </>} button={<PrimaryUpsellButton services={t.services} size="medium">
                                    Button
                                </PrimaryUpsellButton>}/>
                    </DeprecatedMessageBanner>);
        });
        example("Error", () => {
            return (<DeprecatedMessageBanner style={MessageBannerStyle.Error}>
                        <DeprecatedMessageBannerStructure icon={<FlagIcon className=""/>} size="medium" message={<>
                                    Error banner with{" "}
                                    <DangerLink href="" services={t.services} alwaysUnderline>
                                        link
                                    </DangerLink>
                                </>} button={<PrimaryDangerButton services={t.services} size="medium">
                                    Button
                                </PrimaryDangerButton>}/>
                    </DeprecatedMessageBanner>);
        });
        example("Success", () => {
            return (<DeprecatedMessageBanner style={MessageBannerStyle.Success}>
                        <DeprecatedMessageBannerStructure icon={<CheckCircleIcon className=""/>} size="medium" message={<>
                                    Success banner with{" "}
                                    <SecondaryLink href="" services={t.services}>
                                        link
                                    </SecondaryLink>
                                </>} button={<SecondaryButton services={t.services} size="medium">
                                    Button
                                </SecondaryButton>}/>
                    </DeprecatedMessageBanner>);
        });
        example("Beta", () => {
            return (<DeprecatedMessageBanner style={MessageBannerStyle.Beta}>
                        <DeprecatedMessageBannerStructure icon={<MegaphoneIcon className=""/>} size="medium" message={<>
                                    Beta banner with{" "}
                                    <SecondaryLink href="" services={t.services}>
                                        link
                                    </SecondaryLink>
                                </>} button={<SecondaryButton services={t.services} size="medium">
                                    Button
                                </SecondaryButton>}/>
                    </DeprecatedMessageBanner>);
        });
    });
    suite("Alignment", () => {
        example("Left-aligned", () => {
            return (<DeprecatedMessageBanner align="left" className="MessageBannerExamples-alignmentExample">
                        <DeprecatedMessageBannerStructure icon={<InfoIcon />} size="medium" message={<>
                                    {"Left-aligned message with "}
                                    <SecondaryLink href="" services={t.services}>
                                        link
                                    </SecondaryLink>
                                </>}/>
                    </DeprecatedMessageBanner>);
        });
        example("Center-aligned", () => {
            return (<DeprecatedMessageBanner align="center" className="MessageBannerExamples-alignmentExample" style={MessageBannerStyle.Error}>
                        <DeprecatedMessageBannerStructure icon={<FlagIcon className=""/>} size="medium" message={<>
                                    {"Center-aligned message with "}
                                    <SecondaryLink href="" services={t.services}>
                                        link
                                    </SecondaryLink>
                                </>}/>
                    </DeprecatedMessageBanner>);
        });
    });
    suite("Overflow", () => {
        example("Message wraps and content doesn't overflow", () => {
            return (<DeprecatedMessageBanner align="left" className="MessageBannerExamples-overflowExample" style={MessageBannerStyle.Warning}>
                        <DeprecatedMessageBannerStructure icon={<InfoIcon />} size="medium" message={<>
                                    {"One Ring to rule them all, One Ring to find them, One Ring to bring them all and in the darkness bind them. "}
                                </>} button={<SecondaryButton services={t.services} size="medium">
                                    Cast ring into fire
                                </SecondaryButton>}/>
                    </DeprecatedMessageBanner>);
        });
    });
    suite("Padding override", () => {
        example("Horizontal padding", () => {
            return (<DeprecatedMessageBanner className="MessageBannerExamples-horizontalPaddingExample" style={MessageBannerStyle.Warning}>
                        <DeprecatedMessageBannerStructure icon={<InfoIcon />} size="medium" message="Overriding the horizontal content padding" button={<SecondaryButton services={t.services} size="medium">
                                    Button
                                </SecondaryButton>}/>
                    </DeprecatedMessageBanner>);
        });
        example("Vertical padding", () => {
            return (<DeprecatedMessageBanner className="MessageBannerExamples-verticalPaddingExample" style={MessageBannerStyle.Warning}>
                        <DeprecatedMessageBannerStructure icon={<InfoIcon />} size="medium" message="Overriding the vertical content padding" button={<SecondaryButton services={t.services} size="medium">
                                    Button
                                </SecondaryButton>}/>
                    </DeprecatedMessageBanner>);
        });
    });
    suite("Small size", () => {
        example("Small with an icon", () => {
            return (<DeprecatedMessageBanner size="small" style={MessageBannerStyle.Warning}>
                        <DeprecatedMessageBannerStructure miniIcon={<InfoMiniIcon />} size="small" message={<>
                                    {"Small banner with some text and a                 "}
                                    <SecondaryLink href="" services={t.services}>
                                        link
                                    </SecondaryLink>
                                </>}/>
                    </DeprecatedMessageBanner>);
        });
        example("Small with multiline text", () => {
            return (<DeprecatedMessageBanner size="small" style={MessageBannerStyle.Warning}>
                        Small banner with a lot of text: Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
                        aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
                        nisi ut aliquip ex ea commodo consequat.
                    </DeprecatedMessageBanner>);
        });
        example("Small with multiline text, icon, and button", () => {
            return (<DeprecatedMessageBanner size="small" style={MessageBannerStyle.Warning}>
                        <DeprecatedMessageBannerStructure miniIcon={<InfoMiniIcon />} size="small" message="Small banner with a lot of text and an icon: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." button={<SecondaryButton services={t.services} size="small">
                                    Button
                                </SecondaryButton>}/>
                    </DeprecatedMessageBanner>);
        });
    });
    suite("Medium size", () => {
        example("Medium with an icon", () => {
            return (<DeprecatedMessageBanner size="medium" style={MessageBannerStyle.Warning}>
                        <DeprecatedMessageBannerStructure icon={<InfoIcon />} size="medium" message={<>
                                    {"Medium banner with some text and a "}
                                    <SecondaryLink href="" services={t.services}>
                                        link
                                    </SecondaryLink>
                                </>}/>
                    </DeprecatedMessageBanner>);
        });
        example("Medium with multiline text", () => {
            return (<DeprecatedMessageBanner size="medium" style={MessageBannerStyle.Warning}>
                        Medium banner with a lot of text: Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
                        aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
                        nisi ut aliquip ex ea commodo consequat.
                    </DeprecatedMessageBanner>);
        });
        example("Medium with multiline text, icon, and button", () => {
            return (<DeprecatedMessageBanner size="medium" style={MessageBannerStyle.Warning}>
                        <DeprecatedMessageBannerStructure icon={<InfoIcon />} size="medium" message="Medium banner with a lot of text and an icon: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." button={<SecondaryButton services={t.services} size="medium">
                                    Button
                                </SecondaryButton>}/>
                    </DeprecatedMessageBanner>);
        });
    });
});
