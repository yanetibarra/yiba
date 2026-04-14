import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { UserFillMiniIcon } from "asana/web/ui/icons/user_fill_mini_icon";
import { ColorlessPill } from "asana/web/ui/pills/colorless_pill";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ColorlessPill",
    category: "Sol pills",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return <ColorlessPill services={t.services}>Static pill</ColorlessPill>;
    });
    example("with icon", () => {
        return (<ColorlessPill services={t.services}>
                    <UserFillMiniIcon />
                    <InlineText overflow="truncate">Icon</InlineText>
                </ColorlessPill>);
    });
    example("with long text, truncated", () => {
        return (<div className="ColorlessPillExamples-truncationContainer">
                    <ColorlessPill services={t.services}>
                        This is long text that will be truncated
                    </ColorlessPill>
                </div>);
    });
});
