import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { EmptyStateText } from "asana/web/ui/empty_state/empty_state_text";
import { PrimaryLink } from "asana/web/ui/link/primary_link";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    category: "Sol empty states",
    name: "EmptyStateText",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<EmptyStateText heading={loremIpsum({ sentenceCount: 1 })} subHeading={loremIpsum({ sentenceCount: 3 })} services={t.services}/>);
    });
    example("with a link", () => {
        return (<EmptyStateText heading="Heading text" subHeading={<>
                            This sub-heading text also includes a{" "}
                            <PrimaryLink href="#" services={t.services}>
                                clickable link
                            </PrimaryLink>{" "}
                            mixed in with the rest of the text.
                        </>} services={t.services}/>);
    });
});
