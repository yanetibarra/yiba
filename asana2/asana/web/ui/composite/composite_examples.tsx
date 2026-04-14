import { Composite } from "asana/web/ui/composite/composite";
import { CompositeItem } from "asana/web/ui/composite/composite_item";
import { useCompositeState } from "asana/web/ui/composite/composite_state";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Composite",
    category: "Sol misc",
}, s => s, t => {
    const Example = () => {
        const state = useCompositeState();
        return (<Composite state={state}>
                    <CompositeItem>item 1</CompositeItem>
                    <CompositeItem>item 2</CompositeItem>
                    <CompositeItem>item 3</CompositeItem>
                    <CompositeItem>item 4</CompositeItem>
                </Composite>);
    };
    example("default", () => <Example />);
});
