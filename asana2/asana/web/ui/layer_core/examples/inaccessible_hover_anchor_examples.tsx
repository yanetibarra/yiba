import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { InfoIcon } from "asana/web/ui/icons/info_icon";
import { DEFAULT_DELAY_SHOW_MS, DEFAULT_SLOW_DELAY_SHOW_MS, type InaccessibleHoverAnchorProps, InaccessibleHoverAnchor, } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import { LayerBoxStructure } from "asana/web/ui/layer_core/layer_box_structure";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "InaccessibleHoverAnchor",
    category: "Sol layers",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<InaccessibleHoverAnchorProps>, services: UiServiceSet) {
        return (<InaccessibleHoverAnchor anchorRef={null} layer={<LayerBoxStructure className="LayerAnchorExamples-layer">
                            I am a layer!
                        </LayerBoxStructure>} services={services} {...props}>
                    <InfoIcon />
                </InaccessibleHoverAnchor>);
    }
    example("no delay", () => {
        return render({ delayShowMs: 0 }, t.services);
    });
    example("default delay", () => {
        return render({ delayShowMs: DEFAULT_DELAY_SHOW_MS }, t.services);
    });
    example("slow delay", () => {
        return render({ delayShowMs: DEFAULT_SLOW_DELAY_SHOW_MS }, t.services);
    });
});
