import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ModalWithStepperHeader, type ModalWithStepperHeaderProps, } from "asana/web/ui/modal/modal_with_stepper/modal_with_stepper_header";
import { ExampleModalContainer } from "luna/web/example_views/example_modal_container";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "ModalWithStepperHeader",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalWithStepperHeaderProps> = {}) {
        const children = (<ModalWithStepperHeader headingId="something-unique" headingText="Edit project details" isLoading={false} onDismiss={Functions.noop} onBack={Functions.noop} services={t.services} {...props}/>);
        return <ExampleModalContainer size="large">{children}</ExampleModalContainer>;
    }
    example("default", () => {
        return render();
    });
    example("isLoading: true", () => {
        return render({ isLoading: true });
    });
    example("without onBack callback", () => {
        return render({ onBack: undefined });
    });
});
