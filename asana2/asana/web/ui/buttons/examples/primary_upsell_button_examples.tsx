import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryUpsellButton } from "asana/web/ui/buttons/primary_upsell_button";
import { PremiumSmallIcon } from "asana/web/ui/icons/premium_small_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PrimaryUpsellButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    const sizes = ["medium", "large", "xlarge"] as const;
    sizes.forEach(size => {
        suite(size, () => {
            example(`${size}, with a label`, () => {
                return (<PrimaryUpsellButton size={size} services={t.services}>
                            Upgrade
                        </PrimaryUpsellButton>);
            });
            example(`${size}, with an icon`, () => {
                return (<PrimaryUpsellButton icon={<PremiumSmallIcon />} size={size} services={t.services}>
                            Upgrade
                        </PrimaryUpsellButton>);
            });
        });
    });
});
