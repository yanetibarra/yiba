import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PillButton } from "asana/web/ui/buttons/pill_button";
import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { UserFillMiniIcon } from "asana/web/ui/icons/user_fill_mini_icon";
import { Typography } from "asana/web/ui/typography/typography";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PillButton",
    category: "Sol pills",
}, s => s.install(uiServiceSet), t => {
    suite("colors", () => {
        Object.values(ColorHelpers.colorStyles).forEach(color => {
            example(`${color}`, () => {
                return (<PillButton color={color} services={t.services}>
                            <UserFillMiniIcon />
                            <Typography>Icon</Typography>
                        </PillButton>);
            });
        });
    });
});
