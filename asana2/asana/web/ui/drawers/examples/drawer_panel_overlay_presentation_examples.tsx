import { DrawerWidthPxTokens } from "asana/web/ui/drawers/constants/drawer_constants";
import { DrawerPanelOverlayPresentation } from "asana/web/ui/drawers/presentation/drawer_panel_overlay_presentation";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DrawerPanelOverlayPresentation",
    category: "Sol drawers",
}, s => s, t => {
    DrawerWidthPxTokens.forEach(width => {
        example(`width: ${width}`, () => {
            return (<DrawerPanelOverlayPresentation width={width} className="DrawerPanelOverlayPresentationExamples">
                        <Paragraph>{loremIpsum({ sentenceCount: 10 })}</Paragraph>
                    </DrawerPanelOverlayPresentation>);
        });
    });
});
