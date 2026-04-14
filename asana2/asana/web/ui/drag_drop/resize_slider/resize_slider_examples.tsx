import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ResizeSlider } from "asana/web/ui/drag_drop/resize_slider/resize_slider";
import { HStack } from "asana/web/ui/stack/h_stack";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ResizeSlider",
    category: "Sol drag and drop",
}, s => s.install(uiServiceSet), t => {
    example("Basic right-side resize", () => {
        const [width, setWidth] = React.useState(300);
        return (<HStack style={{ height: "200px", width: "500px" }} justify="start">
                    <HStack style={{
                width: `${width}px`,
                backgroundColor: "#f6f8f9",
                border: "1px solid #e8ecee",
                position: "relative",
            }}>
                        <div>Resizable panel (current width: {width}px)</div>
                        <ResizeSlider dragSide="right" resizableElementWidth={width} setResizableElementWidth={setWidth} minResizableElementWidth={200} maxResizableElementWidth={500} services={t.services}/>
                    </HStack>
                    <div style={{ padding: "16px" }}>Content next to resizable panel</div>
                </HStack>);
    });
    example("Left-side resize", () => {
        const [width, setWidth] = React.useState(300);
        return (<HStack style={{ height: "200px", width: "500px" }} justify="end">
                    <div style={{ padding: "16px" }}>Content next to resizable panel</div>
                    <HStack style={{
                width: `${width}px`,
                backgroundColor: "#f6f8f9",
                border: "1px solid #e8ecee",
                position: "relative",
            }}>
                        <div>Left-side resize (width: {width}px)</div>
                        <ResizeSlider dragSide="left" resizableElementWidth={width} setResizableElementWidth={setWidth} minResizableElementWidth={200} maxResizableElementWidth={500} services={t.services}/>
                    </HStack>
                </HStack>);
    });
});
