import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { StatusChip, type StatusChipSentiment } from "asana/web/ui/chip/status_chip";
import { supportedSentiments } from "asana/web/ui/chip/status_chip";
import { StarFillMiniIcon } from "asana/web/ui/icons/star_fill_mini_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "StatusChip",
    category: "Sol status chips",
}, s => s.install(uiServiceSet), t => {
    const sentiments = [...supportedSentiments, "disabled"] as StatusChipSentiment[];
    sentiments.forEach(sentiment => {
        example(`${sentiment}`, () => {
            return <StatusChip sentiment={sentiment} label={sentiment} services={t.services}/>;
        });
    });
    suite("With icons", () => {
        sentiments.forEach(sentiment => {
            example(`${sentiment} with icon`, () => {
                return (<StatusChip sentiment={sentiment} icon={<StarFillMiniIcon />} label={sentiment} services={t.services}/>);
            });
        });
    });
});
