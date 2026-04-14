import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { LayerAnchor, Side, type LayerAnchorProps } from "asana/web/ui/layer_core/layer_anchor";
import { LayerBoxStructure } from "asana/web/ui/layer_core/layer_box_structure";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "LayerAnchor",
    category: "Sol layers",
}, s => s.install(uiServiceSet), t => {
    function LayerAnchorExample(props: Partial<LayerAnchorProps>) {
        const anchorRef = React.useRef<HTMLDivElement>(null);
        const [isOpen, setIsOpen] = React.useState(false);
        return (<LayerAnchor anchorRef={anchorRef} layerContents={<LayerBoxStructure className="LayerAnchorExamples-layer">
                            I am a layer!
                        </LayerBoxStructure>} services={t.services} isLayerVisible={isOpen} hidesOnMouseDownOutside onHide={() => setIsOpen(false)} {...props}>
                    <SecondaryButton ref={anchorRef} onClick={() => setIsOpen(!isOpen)} services={t.services}>{`Click to ${isOpen ? "close" : "open"} layer`}</SecondaryButton>
                </LayerAnchor>);
    }
    example("default", () => {
        return <LayerAnchorExample />;
    });
    example("double nested layer", () => {
        const anchorRef = React.useRef<HTMLDivElement>(null);
        const anchorRef2 = React.useRef<HTMLDivElement>(null);
        const [isOpen, setIsOpen] = React.useState(false);
        return (<LayerAnchor anchorRef={anchorRef} layerContents={<LayerAnchor anchorRef={anchorRef2} layerContents={<LayerBoxStructure className="LayerAnchorExamples-layer">
                                    I am a layer!
                                </LayerBoxStructure>} layerSide={Side.Below} services={t.services} isLayerVisible={isOpen} hidesOnMouseDownOutside onHide={() => setIsOpen(false)}>
                            <LayerBoxStructure className="LayerAnchorExamples-layer" ref={anchorRef2}>
                                I am a layer!
                            </LayerBoxStructure>
                        </LayerAnchor>} layerSide={Side.Right} services={t.services} isLayerVisible={isOpen} hidesOnMouseDownOutside onHide={() => setIsOpen(false)}>
                    <SecondaryButton ref={anchorRef} onClick={() => setIsOpen(!isOpen)} services={t.services}>{`Click to ${isOpen ? "close" : "open"} layer`}</SecondaryButton>
                </LayerAnchor>);
    });
});
