import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { UserFillMiniIcon } from "asana/web/ui/icons/user_fill_mini_icon";
import { PillPresentation } from "asana/web/ui/pills/presentation/pill_presentation";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PillPresentation",
    category: "Sol pills",
}, s => s.install(uiServiceSet), t => {
    suite("static, with icon", () => {
        Object.values(ColorHelpers.colorStyles).forEach(color => {
            example(`${color}`, () => {
                return (<PillPresentation color={color} services={t.services}>
                            <UserFillMiniIcon />
                            <InlineText>Icon</InlineText>
                        </PillPresentation>);
            });
        });
    });
    suite("interactive", () => {
        Object.values(ColorHelpers.colorStyles).forEach(color => {
            example(`${color}`, () => {
                return (<PillPresentation color={color} isInteractive services={t.services}>
                            {color}
                        </PillPresentation>);
            });
        });
    });
    suite("isDisabled", () => {
        Object.values(ColorHelpers.colorStyles).forEach(color => {
            example(`${color}`, () => {
                return (<PillPresentation color={color} isDisabled services={t.services}>
                            <UserFillMiniIcon />
                            <InlineText>Disabled</InlineText>
                        </PillPresentation>);
            });
        });
    });
    example("with long text, truncated", () => {
        return (<div className="PillPresentationExamples-truncationContainer">
                    <PillPresentation color={ColorHelpers.colorStyles.Indigo} services={t.services}>
                        This is long text that will be truncated
                    </PillPresentation>
                </div>);
    });
    example("with long text, truncated, with icon", () => {
        return (<div className="PillPresentationExamples-truncationContainer">
                    <PillPresentation color={ColorHelpers.colorStyles.Blue} services={t.services}>
                        <UserFillMiniIcon />
                        <InlineText overflow="truncate">
                            This is long text that will be truncated
                        </InlineText>
                    </PillPresentation>
                </div>);
    });
});
