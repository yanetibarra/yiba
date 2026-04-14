import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleButton } from "asana/web/ui/buttons/subtle_button";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { cx } from "asana/web/ui/util/class_names";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
const ManyButtons = ({ count, services }: {
    count: number;
    services: UiServiceSet;
}) => {
    return (<>
            {Array(count)
            .fill(0)
            .map((_, i) => (<SubtleButton services={services} key={i}>{`Button ${i}`}</SubtleButton>))}
        </>);
};
examplesSuite({
    name: "Scrollable",
}, s => s.install(uiServiceSet), t => {
    example("Vertical scrollable (default)", () => {
        return (<Scrollable services={t.services} className={cx("ScrollableExamples-scrollable", "ScrollableExamples--setHeight")}>
                    <VStack>
                        <ManyButtons count={20} services={t.services}/>
                    </VStack>
                </Scrollable>);
    });
    example("Horizontal scrollable", () => {
        return (<Scrollable services={t.services} className={cx("ScrollableExamples-scrollable", "ScrollableExamples--setWidth")} direction="horizontal">
                    <HStack>
                        <ManyButtons count={20} services={t.services}/>
                    </HStack>
                </Scrollable>);
    });
    example("Vertical and horizontal scrollable", () => {
        return (<Scrollable services={t.services} className={cx("ScrollableExamples-scrollable", "ScrollableExamples--setWidth", "ScrollableExamples--setHeight")} direction="both">
                    <HStack className="ScrollableExamples-content" wrap>
                        <ManyButtons count={20} services={t.services}/>
                    </HStack>
                </Scrollable>);
    });
    suite("scroll gutter", () => {
        example("scrollGutter auto", () => {
            return (<Scrollable services={t.services} className={cx("ScrollableExamples-scrollable--withBorder", "ScrollableExamples-scrollable", "ScrollableExamples--setHeight")} scrollGutter="auto">
                        <VStack>
                            <ManyButtons count={5} services={t.services}/>
                        </VStack>
                    </Scrollable>);
        });
        example("scrollGutter stable", () => {
            return (<Scrollable services={t.services} className={cx("ScrollableExamples-scrollable--withBorder", "ScrollableExamples-scrollable", "ScrollableExamples--setHeight")} scrollGutter="stable">
                        <VStack>
                            <ManyButtons count={5} services={t.services}/>
                        </VStack>
                    </Scrollable>);
        });
    });
});
