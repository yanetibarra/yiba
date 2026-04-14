import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type StepperProps, Stepper } from "asana/web/ui/stepper/stepper";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "Stepper",
    category: "Sol steppers",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<StepperProps> = {}) {
        return (<div className="StepperExamples-container">
                    <Stepper isLoading={props.isLoading} services={t.services} activeStepIndex={1} steps={[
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
            ]} {...props}/>
                </div>);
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
    example("with descriptions", () => {
        return render({
            steps: [
                {
                    title: "Goal type",
                    onClick: Functions.noop,
                    description: "Select the type of goals you would like to set",
                },
                {
                    title: "Owner & access",
                    isOptional: true,
                    onClick: Functions.noop,
                    description: "Select who the owner is and who can access this goal",
                },
                {
                    title: "Time Period",
                    isOptional: true,
                    onClick: Functions.noop,
                    description: "Select the time period for this goal",
                },
            ],
        });
    });
    example("with a disabled step", () => {
        return render({
            steps: [
                {
                    title: "Goal type",
                    onClick: Functions.noop,
                    description: "Select the type of goals you would like to set",
                },
                {
                    title: "Owner & access",
                    isOptional: true,
                    onClick: Functions.noop,
                    description: "Select who the owner is and who can access this goal",
                },
                {
                    title: "Time Period",
                    isOptional: true,
                    onClick: Functions.noop,
                    description: "Select the time period for this goal",
                    isDisabled: true,
                },
            ],
        });
    });
});
