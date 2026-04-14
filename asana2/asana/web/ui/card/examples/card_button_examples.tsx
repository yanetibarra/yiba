import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CardButton } from "asana/web/ui/card/card_button";
import { RulesEnhancedIcon } from "asana/web/ui/icons/enhanced_icons/rules_enhanced_icon";
import { ChevronRightIcon } from "asana/web/ui/icons/icons";
import { Heading } from "asana/web/ui/typography/heading";
import { Typography } from "asana/web/ui/typography/typography";
import { claim } from "asana/web/ui/util/unique_id";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "CardButton",
    category: "Sol cards",
}, s => s.install(uiServiceSet), t => {
    suite("States", () => {
        example("enabled", () => {
            return (<CardButton services={t.services}>
                        <div className="CardButtonExamples-exampleContent">Add chart</div>
                    </CardButton>);
        });
        example("disabled", () => {
            return (<CardButton isDisabled services={t.services}>
                        <div className="CardButtonExamples-exampleContent">Add chart</div>
                    </CardButton>);
        });
        example("invalid", () => {
            return (<CardButton isInvalid services={t.services}>
                        <div className="CardButtonExamples-exampleContent">Add chart</div>
                    </CardButton>);
        });
    });
    suite("With image asset and multi-line text", () => {
        example("using illustrations and text components", () => {
            const labelId = claim();
            const descriptionId = claim();
            return (<CardButton className="CardButtonExamples-complex" aria-labelledby={labelId} aria-describedby={descriptionId} services={t.services}>
                        <RulesEnhancedIcon services={t.services} color="yellow" size="small"/>
                        <div className="CardButtonExamples-complexContent">
                            <Heading id={labelId} level="h6" color="default">
                                Open rule builder
                            </Heading>
                            <Typography id={descriptionId} size="medium" color="weak">
                                Create new rules from scratch
                            </Typography>
                        </div>
                        <ChevronRightIcon />
                    </CardButton>);
        });
    });
});
