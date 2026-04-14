import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as BreakpointContext from "asana/web/ui/breakpoint/internal/breakpoint_context";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { Align } from "asana/web/ui/layer_core/anchored_layer_renderer";
import { LayerBoxStructure } from "asana/web/ui/layer_core/layer_box_structure";
import { DialogAnchor } from "asana/web/ui/non_modal_dialog/dialog_anchor";
import { NonModalDialog } from "asana/web/ui/non_modal_dialog/non_modal_dialog";
import { SortButton } from "asana/web/ui/toolbar/filter_toggle_buttons/sort_button";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import { useRef, useState } from "react";
examplesSuite({ name: "SortButton" }, s => s.install(uiServiceSet), t => {
    suite("states", () => {
        example("default", () => (<SortButton countOrLabel={0} isPressed={false} onClick={() => { }} onClear={() => { }} services={t.services}/>));
        example("with applied sort (count)", () => (<SortButton countOrLabel={2} isPressed onClick={() => { }} onClear={() => { }} services={t.services}/>));
        example("with applied sort (label)", () => (<SortButton countOrLabel="Due date" isPressed onClick={() => { }} onClear={() => { }} services={t.services}/>));
    });
    suite("mobile", () => {
        example("default", () => (<BreakpointContext.Context.Provider value="mobile">
                    <SortButton countOrLabel={0} isPressed={false} onClick={() => { }} onClear={() => { }} services={t.services}/>
                </BreakpointContext.Context.Provider>));
        example("with applied sort", () => (<BreakpointContext.Context.Provider value="mobile">
                    <SortButton countOrLabel={2} isPressed onClick={() => { }} onClear={() => { }} services={t.services}/>
                </BreakpointContext.Context.Provider>));
    });
    suite("interactive", () => {
        example("with dialog", () => {
            const [count, setCount] = useState(0);
            const buttonRef = useRef<HTMLDivElement>(null);
            const focusAnchor = () => buttonRef.current?.focus();
            return (<DialogAnchor focusAnchor={focusAnchor} services={t.services} renderAnchor={anchorProps => (<SortButton {...anchorProps} countOrLabel={count} isPressed={count > 0} onClear={() => setCount(0)} services={t.services} ref={buttonRef}/>)} renderDialog={dialogProps => (<NonModalDialog {...dialogProps} services={t.services} aria-label="Sort dialog">
                                <LayerBoxStructure className="FilterTrainExamples-dialog">
                                    <PrimaryButton onClick={() => setCount(count + 1)} services={t.services} size="medium">
                                        Increment counter
                                    </PrimaryButton>
                                </LayerBoxStructure>
                            </NonModalDialog>)} layerAlign={Align.End}/>);
        });
    });
});
