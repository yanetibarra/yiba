import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ModalHeaderCloseButton, type ModalHeaderCloseButtonProps, } from "asana/web/ui/modal/modal_core/modal_header_close_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "ModalHeaderCloseButton",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalHeaderCloseButtonProps> = {}) {
        return (<ModalHeaderCloseButton isLoading={false} onClick={Functions.noop} services={t.services} {...props}/>);
    }
    example("default", () => {
        return render({});
    });
    example("isLoading: true", () => {
        return render({ isLoading: true });
    });
});
