import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ModalWithStepperContent, type ModalWithStepperContentProps, } from "asana/web/ui/modal/modal_with_stepper/modal_with_stepper_content";
import { ExampleModalContainer } from "luna/web/example_views/example_modal_container";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ModalWithStepperContent",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalWithStepperContentProps> = {}) {
        return (<ExampleModalContainer size="medium">
                    <ModalWithStepperContent services={t.services} {...props}>
                        Something here
                    </ModalWithStepperContent>
                </ExampleModalContainer>);
    }
    example("default", () => {
        return render();
    });
});
