import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { InverseCardButton } from "asana/web/ui/card/inverse_card_button";
import { RulesEnhancedIcon } from "asana/web/ui/icons/enhanced_icons/rules_enhanced_icon";
import { ChevronRightIcon } from "asana/web/ui/icons/icons";
import { BlockText } from "asana/web/ui/typography/block_text";
import { Heading } from "asana/web/ui/typography/heading";
import { Typography } from "asana/web/ui/typography/typography";
import { claim } from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "InverseCardButton",
    category: "Sol cards",
}, s => s.install(uiServiceSet), t => {
    example("enabled", () => {
        return (<div className="InverseCardButtonExamples">
                    <InverseCardButton services={t.services}>
                        <BlockText className="InverseCardButtonExamples-exampleContent" color="inverseWeak" size="medium">
                            Add chart
                        </BlockText>
                    </InverseCardButton>
                </div>);
    });
    example("with image asset and multi-line text", () => {
        const labelId = claim();
        const descriptionId = claim();
        return (<div className="InverseCardButtonExamples">
                    <InverseCardButton className="InverseCardButtonExamples-complex" aria-labelledby={labelId} aria-describedby={descriptionId} services={t.services}>
                        <RulesEnhancedIcon services={t.services} color="yellow" size="small"/>
                        <div className="InverseCardButtonExamples-complexContent">
                            <Heading id={labelId} level="h6" color="inverseWeak">
                                Open rule builder
                            </Heading>
                            <Typography id={descriptionId} size="medium" color="inverseWeak">
                                Create new rules from scratch
                            </Typography>
                        </div>
                        <ChevronRightIcon />
                    </InverseCardButton>
                </div>);
    });
});
