import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type PrimaryDangerButtonSize, PrimaryDangerButton, } from "asana/web/ui/buttons/primary_danger_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { AlertIcon } from "asana/web/ui/icons/alert_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PrimaryDangerButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    const sizes: PrimaryDangerButtonSize[] = ["medium", "large", "xlarge"];
    sizes.forEach(size => {
        suite(size, () => {
            example(`${size}, with a label`, () => {
                return (<PrimaryDangerButton size={size} services={t.services}>
                            Delete project
                        </PrimaryDangerButton>);
            });
            example(`${size}, with an icon`, () => {
                return (<PrimaryDangerButton icon={<AlertIcon />} size={size} services={t.services}>
                            Delete project
                        </PrimaryDangerButton>);
            });
            example(`${size}, disabled`, () => {
                return (<PrimaryDangerButton icon={<AlertIcon />} isDisabled size={size} services={t.services}>
                            Delete project
                        </PrimaryDangerButton>);
            });
        });
    });
    suite("Sol docs examples", () => {
        example("Sol docs buttons page, focus management example", () => {
            return (<HStack gap="spacing-8">
                        <SecondaryButton services={t.services}>Cancel</SecondaryButton>
                        <TooltipAnchor services={t.services} layer={<Tooltip services={t.services}>
                                    You don't have the permissions to delete this codebase
                                </Tooltip>}>
                            <PrimaryDangerButton services={t.services} isDisabled tabIndex={0}>
                                Delete codebase
                            </PrimaryDangerButton>
                        </TooltipAnchor>
                    </HStack>);
        });
    });
});
