import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type HiddenLinkProps, HiddenLink } from "asana/web/ui/link/hidden_link";
import { Heading } from "asana/web/ui/typography/heading";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "HiddenLink",
    category: "Sol links",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<HiddenLinkProps> = {}) {
        return (<HiddenLink href="/" services={t.services} {...props}>
                    Project name
                </HiddenLink>);
    }
    example("default", () => {
        return render();
    });
    example("usually used to make entire strings linkable", () => {
        return <Heading level="h2">{render({ children: "Conversation title" })}</Heading>;
    });
    example("the default state inherits the color of the parent container", () => {
        return <Heading level="h6">{render({ children: "Project name" })}</Heading>;
    });
});
