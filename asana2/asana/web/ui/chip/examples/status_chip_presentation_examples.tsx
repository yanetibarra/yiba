import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { StatusChipPresentation, supportedSentiments, type StatusChipPresentationSentiment, } from "asana/web/ui/chip/status_chip_presentation";
import { StarFillMiniIcon } from "asana/web/ui/icons/star_fill_mini_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "StatusChipPresentation",
    category: "Sol status chips",
}, s => s.install(uiServiceSet), t => {
    const sentiments = [
        ...supportedSentiments,
        "disabled",
    ] as StatusChipPresentationSentiment[];
    sentiments.forEach(sentiment => {
        example(`${sentiment}`, () => {
            return (<StatusChipPresentation sentiment={sentiment} services={t.services} label={sentiment}/>);
        });
    });
    suite("With icons", () => {
        sentiments.forEach(sentiment => {
            example(`${sentiment} with icon`, () => {
                return (<StatusChipPresentation sentiment={sentiment} icon={<StarFillMiniIcon />} services={t.services} label={sentiment}/>);
            });
        });
    });
});
