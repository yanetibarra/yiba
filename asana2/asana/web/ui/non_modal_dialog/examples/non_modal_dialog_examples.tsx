import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LayerBoxStructure } from "asana/web/ui/layer_core/layer_box_structure";
import { NonModalDialog, type NonModalDialogProps, } from "asana/web/ui/non_modal_dialog/non_modal_dialog";
import { Heading } from "asana/web/ui/typography/heading";
import { claim } from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "NonModalDialog",
    category: "Sol non-modal dialogs",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<React.PropsWithChildren<NonModalDialogProps>>) {
        const headingId = claim();
        return (<NonModalDialog services={t.services} aria-labelledby={headingId} onHide={() => { }} {...props}>
                    {props.children ? (props.children) : (<Heading id={headingId} level="h3">
                            My Dialog
                        </Heading>)}
                </NonModalDialog>);
    }
    example("basic", () => {
        return render({});
    });
    example("with styling", () => {
        const headingId = claim();
        return render({
            "aria-labelledby": headingId,
            children: (<LayerBoxStructure className="NonModalDialogExamples-content">
                        <Heading id={headingId} level="h5">
                            My Dialog
                        </Heading>
                        <div>I'm a dialog!</div>
                    </LayerBoxStructure>),
        });
    });
});
