import { Disclosure } from "asana/web/ui/disclosure/disclosure";
import { DisclosureContent } from "asana/web/ui/disclosure/disclosure_content";
import { useDisclosureState } from "asana/web/ui/disclosure/disclosure_state";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Disclosure",
    category: "Sol misc",
}, s => s, t => {
    const Example = () => {
        const state = useDisclosureState();
        return (<>
                    <Disclosure state={state}>Press me</Disclosure>
                    <DisclosureContent state={state}>This content is disclosed.</DisclosureContent>
                </>);
    };
    example("default", () => <Example />);
});
