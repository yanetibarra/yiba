import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type ModalStepperProps, ModalStepper, } from "asana/web/ui/modal/modal_with_stepper/modal_stepper";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "ModalStepper",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalStepperProps> = {}) {
        return (<ModalStepper isLoading={props.isLoading} services={t.services} activeStepIndex={1} steps={[
                {
                    title: "Goal type",
                    onClick: Functions.noop,
                },
                {
                    title: "Owner & access",
                    onClick: Functions.noop,
                },
                {
                    title: "Time period",
                    isDisabled: true,
                    onClick: Functions.noop,
                },
            ]} {...props}/>);
    }
    example("default", () => {
        return render();
    });
    example("with an optional step", () => {
        return render({
            steps: [
                {
                    title: "Goal type",
                    onClick: Functions.noop,
                },
                {
                    title: "Owner & access",
                    isOptional: true,
                    onClick: Functions.noop,
                },
            ],
        });
    });
});
