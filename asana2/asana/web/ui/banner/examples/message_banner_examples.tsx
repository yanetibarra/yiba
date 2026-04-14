import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { MessageBanner } from "asana/web/ui/banner/message_banner";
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
import { HStack } from "asana/web/ui/stack/h_stack";
import { InlineText } from "asana/web/ui/typography/inline_text";
import * as ExampleComponentRegistry from "luna/web/testing/examples/example_component_registry";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "MessageBanner",
    category: "Sol banners",
    containerDisplay: ExampleComponentRegistry.ContainerDisplay.FlexColumn,
}, s => s.install(uiServiceSet), t => {
    suite("Sentiments/Styles", () => {
        example("Default", () => {
            return (<MessageBanner sentiment="default" icon={<InfoIcon />} size="medium" message={<>
                                Default banner with{" "}
                                <SecondaryLink href="" services={t.services}>
                                    link
                                </SecondaryLink>
                            </>} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>} services={t.services}/>);
        });
        example("Warning", () => {
            return (<MessageBanner sentiment="warning" icon={<AlertIcon />} size="medium" message={<>
                                Warning banner with{" "}
                                <SecondaryLink href="" services={t.services}>
                                    link
                                </SecondaryLink>
                            </>} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>} services={t.services}/>);
        });
        example("Upsell", () => {
            return (<MessageBanner sentiment="upsell" icon={<PremiumSmallIcon />} size="medium" message={<>
                                Upsell banner with{" "}
                                <UpsellLink href="" services={t.services}>
                                    link
                                </UpsellLink>
                            </>} button={<PrimaryUpsellButton services={t.services} size="medium">
                                Button
                            </PrimaryUpsellButton>} services={t.services}/>);
        });
        example("Danger", () => {
            return (<MessageBanner sentiment="danger" icon={<FlagIcon />} size="medium" message={<>
                                Error banner with{" "}
                                <DangerLink href="" services={t.services} alwaysUnderline>
                                    link
                                </DangerLink>
                            </>} button={<PrimaryDangerButton services={t.services} size="medium">
                                Button
                            </PrimaryDangerButton>} services={t.services}/>);
        });
        example("Success", () => {
            return (<MessageBanner sentiment="success" icon={<CheckCircleIcon />} size="medium" message={<>
                                Success banner with{" "}
                                <SecondaryLink href="" services={t.services}>
                                    link
                                </SecondaryLink>
                            </>} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>} services={t.services}/>);
        });
        example("Beta", () => {
            return (<MessageBanner sentiment="beta" icon={<MegaphoneIcon />} size="medium" message={<>
                                Beta banner with{" "}
                                <SecondaryLink href="" services={t.services}>
                                    link
                                </SecondaryLink>
                            </>} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>} services={t.services}/>);
        });
    });
    suite("Alignment", () => {
        example("Left-aligned", () => {
            return (<MessageBanner align="start" className="MessageBannerExamples-alignmentExample" icon={<InfoIcon />} size="medium" message={<>
                                {"Left-aligned message with "}
                                <SecondaryLink href="" services={t.services}>
                                    link
                                </SecondaryLink>
                            </>} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>} services={t.services}/>);
        });
        example("Center-aligned", () => {
            return (<MessageBanner align="center" className="MessageBannerExamples-alignmentExample" sentiment="danger" icon={<FlagIcon />} size="medium" message={<>
                                {"Center-aligned message with "}
                                <DangerLink href="" services={t.services} alwaysUnderline>
                                    link
                                </DangerLink>
                            </>} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>} services={t.services}/>);
        });
        example("Space-between", () => {
            return (<MessageBanner align="space-between" className="MessageBannerExamples-alignmentExample" sentiment="warning" icon={<InfoIcon />} size="medium" message={<>
                                {"Space-between message with "}
                                <SecondaryLink href="" services={t.services}>
                                    link
                                </SecondaryLink>
                            </>} button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>} services={t.services}/>);
        });
    });
    suite("Horizontal padding", () => {
        ([
            "spacing-0",
            "spacing-4",
            "spacing-8",
            "spacing-12",
            "spacing-16",
            "spacing-24",
            "spacing-32",
            "spacing-48",
            "spacing-64",
            "spacing-80",
        ] as const).forEach(hPadding => {
            example(hPadding, () => {
                return (<MessageBanner hPadding={hPadding} sentiment="danger" icon={<FlagIcon />} message="Message Banner with horizontal padding" services={t.services}/>);
            });
        });
    });
    suite("Overflow", () => {
        example("Message wraps and content doesn't overflow", () => {
            return (<MessageBanner align="start" className="MessageBannerExamples-overflowExample" sentiment="warning" icon={<InfoIcon />} size="medium" message="One Ring to rule them all, One Ring to find them, One Ring to bring them all and in the darkness bind them." button={<SecondaryButton services={t.services} size="medium">
                                Cast ring into fire
                            </SecondaryButton>} services={t.services}/>);
        });
        example("Message contents can be truncatable", () => {
            return (<MessageBanner align="start" className="MessageBannerExamples-overflowExample" sentiment="warning" icon={<InfoIcon />} size="medium" message={<HStack>
                                <InlineText overflow="truncate">
                                    One Ring to rule them all, One Ring to find them, One Ring to
                                    bring them all and in the darkness bind them.
                                </InlineText>
                            </HStack>} button={<SecondaryButton services={t.services} size="medium">
                                Cast ring into fire
                            </SecondaryButton>} services={t.services}/>);
        });
    });
    (["small", "medium"] as const).forEach(size => {
        suite(`${size} size`, () => {
            example(`${size} with an icon`, () => {
                return (<MessageBanner size={size} sentiment="warning" icon={size === "small" ? <InfoMiniIcon /> : <InfoIcon />} message={<>
                                    {`${size} banner with some text and a `}
                                    <SecondaryLink href="" services={t.services}>
                                        link
                                    </SecondaryLink>
                                </>} services={t.services}/>);
            });
            example(`${size} with multiline text`, () => {
                return (<MessageBanner size={size} sentiment="warning" message={`${size} banner with a lot of text: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`} services={t.services}/>);
            });
            example(`${size} with multiline text, icon, and button`, () => {
                return (<MessageBanner size={size} sentiment="warning" icon={size === "small" ? <InfoMiniIcon /> : <InfoIcon />} message={`${size} banner with a lot of text and an icon: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`} button={<SecondaryButton services={t.services} size={size}>
                                    Button
                                </SecondaryButton>} services={t.services}/>);
            });
        });
    });
});
