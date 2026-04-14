import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PlaceholderCardButton } from "asana/web/ui/card/placeholder_card_button";
import { ChartAddIcon } from "asana/web/ui/icons/icons";
import { BlockText } from "asana/web/ui/typography/block_text";
import { Heading } from "asana/web/ui/typography/heading";
import { Typography } from "asana/web/ui/typography/typography";
import { claim } from "asana/web/ui/util/unique_id";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PlaceholderCardButton",
    category: "Sol cards",
}, s => s.install(uiServiceSet), t => {
    suite("States", () => {
        example("enabled", () => {
            return (<PlaceholderCardButton services={t.services}>
                        <BlockText className="PlaceholderCardButtonExamples-exampleContent" size="medium">
                            Add chart
                        </BlockText>
                    </PlaceholderCardButton>);
        });
        example("disabled", () => {
            return (<PlaceholderCardButton isDisabled services={t.services}>
                        <BlockText className="PlaceholderCardButtonExamples-exampleContent" size="medium">
                            Add chart
                        </BlockText>
                    </PlaceholderCardButton>);
        });
    });
    suite("With image asset and multi-line text", () => {
        example("using illustrations and text components", () => {
            const labelId = claim();
            const descriptionId = claim();
            return (<PlaceholderCardButton className="PlaceholderCardButtonExamples-complex" aria-labelledby={labelId} aria-describedby={descriptionId} services={t.services}>
                        <ChartAddIcon className="PlaceholderCardButtonExamples-complexIcon" size="large"/>
                        
                        <Heading id={labelId} level="h4" color="weak">
                            Add custom chart
                        </Heading>
                        <Typography id={descriptionId} size="small" color="weak">
                            Requires Asana Premium
                        </Typography>
                        
                    </PlaceholderCardButton>);
        });
    });
});
