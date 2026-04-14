import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { DialogDisclosure } from "asana/web/ui/non_modal_dialog/dialog_disclosure";
import { NonModalDialog } from "asana/web/ui/non_modal_dialog/non_modal_dialog";
import { Heading } from "asana/web/ui/typography/heading";
import { claim } from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "DialogDisclosure",
    category: "Sol non-modal dialogs",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        const Example = () => {
            const headingId = claim();
            return (<DialogDisclosure renderDisclosure={disclosureProps => (<SecondaryButton services={t.services} {...disclosureProps}>
                                Click me
                            </SecondaryButton>)} renderDialog={dialogProps => (<NonModalDialog aria-labelledby={headingId} services={t.services} {...dialogProps}>
                                <>
                                    <Heading level="h4" id={headingId}>
                                        My dialog
                                    </Heading>
                                    My dialog contents
                                </>
                            </NonModalDialog>)} services={t.services}/>);
        };
        return <Example />;
    });
    example("controlled", () => {
        const headingId = claim();
        const [open, setOpen] = React.useState(true);
        return (<DialogDisclosure open={open} setOpen={setOpen} renderDisclosure={disclosureProps => (<SecondaryButton services={t.services} {...disclosureProps}>
                            Click me
                        </SecondaryButton>)} renderDialog={dialogProps => (<NonModalDialog aria-labelledby={headingId} services={t.services} {...dialogProps}>
                            <>
                                <Heading level="h4" id={headingId}>
                                    My dialog
                                </Heading>
                                My dialog contents
                            </>
                        </NonModalDialog>)} services={t.services}/>);
    });
    example("uncontrolled with logging", () => {
        const Example = () => {
            const headingId = claim();
            return (<DialogDisclosure setOpen={open => console.log(`I am logging this result when ${open}`)} renderDisclosure={disclosureProps => (<SecondaryButton services={t.services} {...disclosureProps}>
                                Click me
                            </SecondaryButton>)} renderDialog={dialogProps => (<NonModalDialog aria-labelledby={headingId} services={t.services} {...dialogProps}>
                                <>
                                    <Heading level="h4" id={headingId}>
                                        My dialog
                                    </Heading>
                                    My dialog contents
                                </>
                            </NonModalDialog>)} services={t.services}/>);
        };
        return <Example />;
    });
    example("uncontrolled with default open", () => {
        const Example = () => {
            const headingId = claim();
            return (<DialogDisclosure defaultOpen renderDisclosure={disclosureProps => (<SecondaryButton services={t.services} {...disclosureProps}>
                                Click me
                            </SecondaryButton>)} renderDialog={dialogProps => (<NonModalDialog aria-labelledby={headingId} services={t.services} {...dialogProps}>
                                <>
                                    <Heading level="h4" id={headingId}>
                                        My dialog
                                    </Heading>
                                    My dialog contents
                                </>
                            </NonModalDialog>)} services={t.services}/>);
        };
        return <Example />;
    });
});
