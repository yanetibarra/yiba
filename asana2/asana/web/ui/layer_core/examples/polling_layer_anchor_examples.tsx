import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { LayerBoxStructure } from "asana/web/ui/layer_core/layer_box_structure";
import { PollingLayerAnchor, type PollingLayerAnchorProps, } from "asana/web/ui/layer_core/polling_layer_anchor";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "PollingLayerAnchor",
    category: "Sol layers",
    shouldSkipScreenshotTest: true,
}, s => s.install(uiServiceSet), t => {
    function PollingLayerAnchorExample(props: Partial<PollingLayerAnchorProps>) {
        const anchorRef = React.useRef<HTMLDivElement>(null);
        const [isOpen, setIsOpen] = React.useState(false);
        const [isLeft, setIsLeft] = React.useState(true);
        const isLeftRef = React.useRef(isLeft);
        React.useEffect(() => {
            const interval = t.services.chronometer.interval(() => {
                const newIsLeft = !isLeftRef.current;
                setIsLeft(newIsLeft);
                isLeftRef.current = newIsLeft;
            }, 1000);
            return () => interval.release();
        }, []);
        return (<PollingLayerAnchor anchorRef={anchorRef} layerContents={<LayerBoxStructure className="PollingLayerAnchorExamples-layer">
                            I am a layer!
                        </LayerBoxStructure>} services={t.services} isVisible={isOpen} {...props}>
                    <div style={{ width: 500, height: 500 }}>
                        <SecondaryButton ref={anchorRef} onClick={() => setIsOpen(!isOpen)} services={t.services} style={{
                position: "relative",
                left: isLeft ? 0 : 50,
                transition: "left 600ms",
            }}>{`Click to ${isOpen ? "close" : "open"} layer`}</SecondaryButton>
                    </div>
                </PollingLayerAnchor>);
    }
    example("default", () => <PollingLayerAnchorExample />);
});
