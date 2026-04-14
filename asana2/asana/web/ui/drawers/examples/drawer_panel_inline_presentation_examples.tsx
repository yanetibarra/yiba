import { DrawerPanelInlinePresentation } from "asana/web/ui/drawers/presentation/drawer_panel_inline_presentation";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DrawerPanelInlinePresentation",
    category: "Sol drawers",
}, s => s, t => {
    example(`arbitrary width`, () => {
        return (<DrawerPanelInlinePresentation className="DrawerPanelInlinePresentationExamples">
                    <Paragraph>{loremIpsum({ sentenceCount: 10 })}</Paragraph>
                </DrawerPanelInlinePresentation>);
    });
});
