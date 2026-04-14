import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { StackPlayground } from "asana/web/ui/stack/examples/stack_playground";
import { makeSpacer, makeInflexible, Stack } from "asana/web/ui/stack/stack";
import { cx } from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Stack",
    category: "Sol stacks",
}, s => s.install(uiServiceSet), t => {
    example("stack", () => {
        return <StackPlayground services={t.services}/>;
    });
    example("stack with spacer", () => {
        return (<Stack align="stretch" direction="row" justify="start" className="StackExamples-makeSpacerContainer">
                    <div className={makeSpacer("StackExamples-baseItem")}>Item with space!</div>
                    <div className="StackExamples-baseItem">Item 2</div>
                    <div className="StackExamples-baseItem">Item 3</div>
                    <div className={makeSpacer("StackExamples-baseItem")}>Item with space!</div>
                    <div className="StackExamples-baseItem">Item 5</div>
                </Stack>);
    });
    example("stack with inflexible spacer", () => {
        return (<Stack align="center" direction="row" justify="start" className="StackExamples-makeInflexibleContainer">
                    <div className={makeInflexible(cx("StackExamples-baseItem", "StackExamples-inflexibleItemExample"))}>
                        I am not very flexible.
                    </div>
                    <div className={cx("StackExamples-baseItem", "StackExamples-inflexibleItemExample")}>
                        Item 2
                    </div>
                    <div className={cx("StackExamples-baseItem", "StackExamples-inflexibleItemExample")}>
                        Item 3
                    </div>
                    <div className={cx("StackExamples-baseItem", "StackExamples-inflexibleItemExample")}>
                        Item 4
                    </div>
                    <div className={cx("StackExamples-baseItem", "StackExamples-inflexibleItemExample")}>
                        Item 5
                    </div>
                </Stack>);
    });
    example("stack with wrapping", () => {
        return (<Stack align="stretch" direction="row" justify="start" className="StackExamples-wrappingContainer" wrap>
                    <div className="StackExamples-baseItem">Item with space!</div>
                    <div className="StackExamples-baseItem">Item 2</div>
                    <div className="StackExamples-baseItem">Item 3</div>
                    <div className="StackExamples-baseItem">Item with space!</div>
                    <div className="StackExamples-baseItem">Item 5</div>
                </Stack>);
    });
});
