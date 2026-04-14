import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as BreakpointContext from "asana/web/ui/breakpoint/internal/breakpoint_context";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { Align } from "asana/web/ui/layer_core/anchored_layer_renderer";
import { LayerBoxStructure } from "asana/web/ui/layer_core/layer_box_structure";
import { DialogAnchor } from "asana/web/ui/non_modal_dialog/dialog_anchor";
import { NonModalDialog } from "asana/web/ui/non_modal_dialog/non_modal_dialog";
import { FilterButton } from "asana/web/ui/toolbar/filter_toggle_buttons/filter_button";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import { useRef, useState } from "react";
examplesSuite({ name: "FilterButton" }, s => s.install(uiServiceSet), t => {
    suite("states", () => {
        example("default", () => (<FilterButton countOrLabel={0} isPressed={false} onClick={() => { }} onClear={() => { }} services={t.services}/>));
        example("with applied filters (count)", () => (<FilterButton countOrLabel={3} isPressed onClick={() => { }} onClear={() => { }} services={t.services}/>));
        example("with applied filters (label)", () => (<FilterButton countOrLabel="Assignee" isPressed onClick={() => { }} onClear={() => { }} services={t.services}/>));
    });
    suite("mobile", () => {
        example("default", () => (<BreakpointContext.Context.Provider value="mobile">
                    <FilterButton countOrLabel={0} isPressed={false} onClick={() => { }} onClear={() => { }} services={t.services}/>
                </BreakpointContext.Context.Provider>));
        example("with applied filters", () => (<BreakpointContext.Context.Provider value="mobile">
                    <FilterButton countOrLabel={3} isPressed onClick={() => { }} onClear={() => { }} services={t.services}/>
                </BreakpointContext.Context.Provider>));
    });
    suite("interactive", () => {
        example("with dialog", () => {
            const [count, setCount] = useState(0);
            const buttonRef = useRef<HTMLDivElement>(null);
            const focusAnchor = () => buttonRef.current?.focus();
            return (<DialogAnchor focusAnchor={focusAnchor} services={t.services} renderAnchor={anchorProps => (<FilterButton {...anchorProps} countOrLabel={count} isPressed={count > 0} onClear={() => setCount(0)} services={t.services} ref={buttonRef}/>)} renderDialog={dialogProps => (<NonModalDialog {...dialogProps} services={t.services} aria-label="Filter dialog">
                                <LayerBoxStructure className="FilterTrainExamples-dialog">
                                    <PrimaryButton onClick={() => setCount(count + 1)} services={t.services} size="medium">
                                        Increment counter
                                    </PrimaryButton>
                                </LayerBoxStructure>
                            </NonModalDialog>)} layerAlign={Align.End}/>);
        });
    });
});
