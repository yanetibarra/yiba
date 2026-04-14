import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ModalPanel, type ModalPanelProps } from "asana/web/ui/modal/modal_core/modal_panel";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ModalPanel",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalPanelProps> = {}) {
        return (<ModalPanel services={t.services} {...props}>
                    Panel content goes here
                </ModalPanel>);
    }
    example("basic", () => render());
    example("width 240", () => render({ width: "240" }));
    example("width 360", () => render({ width: "360" }));
    example("responsive", () => render({ isResponsive: true }));
    example("responsive width 360", () => render({ isResponsive: true, width: "360" }));
    example("empty", () => <ModalPanel services={t.services}/>);
    example("long content", () => (<ModalPanel services={t.services}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </ModalPanel>));
    example("long unbroken content", () => (<ModalPanel services={t.services}>
                Aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
            </ModalPanel>));
});
