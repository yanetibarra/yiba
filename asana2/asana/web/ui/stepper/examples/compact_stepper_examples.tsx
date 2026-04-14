import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type CompactStepperProps, CompactStepper } from "asana/web/ui/stepper/compact_stepper";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "CompactStepper",
    category: "Sol steppers",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<CompactStepperProps> = {}) {
        return (<div className="CompactStepperExamples-container">
                    <CompactStepper isLoading={props.isLoading} services={t.services} activeStepIndex={0} steps={[
                {
                    title: "Review portfolio slide",
                    onClick: Functions.noop,
                },
                {
                    title: "Review work in portfolio",
                    onClick: Functions.noop,
                },
            ]} {...props}/>
                </div>);
    }
    example("default", () => {
        return render();
    });
    example("with an optional step", () => {
        return render({
            activeStepIndex: 1,
            steps: [
                {
                    title: "Review portfolio slide",
                    onClick: Functions.noop,
                },
                {
                    title: "Edit portfolio slide",
                    isOptional: true,
                    onClick: Functions.noop,
                },
                {
                    title: "Review work in portfolio",
                    onClick: Functions.noop,
                },
            ],
        });
    });
    example("with a disabled step", () => {
        return render({
            activeStepIndex: 1,
            steps: [
                {
                    title: "Review portfolio slide",
                    onClick: Functions.noop,
                },
                {
                    title: "Edit portfolio slide",
                    isDisabled: true,
                    onClick: Functions.noop,
                },
                {
                    title: "Review work in portfolio",
                    onClick: Functions.noop,
                },
            ],
        });
    });
});
