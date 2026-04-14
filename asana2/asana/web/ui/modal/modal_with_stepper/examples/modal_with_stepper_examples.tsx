import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ModalStepper } from "asana/web/ui/modal/modal_with_stepper/modal_stepper";
import { ModalWithStepper, type ModalWithStepperProps, } from "asana/web/ui/modal/modal_with_stepper/modal_with_stepper";
import { ModalWithStepperContent } from "asana/web/ui/modal/modal_with_stepper/modal_with_stepper_content";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Typography } from "asana/web/ui/typography/typography";
import { ExampleModalWithStepper } from "luna/web/example_views/example_modal_with_stepper";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "ModalWithStepper",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalWithStepperProps> = {}) {
        return (<ModalWithStepper activeStepIndex={1} headingText="Create a goal" onBack={Functions.noop} onDismiss={Functions.noop} services={t.services} stepper={<ModalStepper isLoading={props.isLoading} services={t.services} activeStepIndex={1} steps={[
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
                        onClick: Functions.noop,
                    },
                ]}/>} stepContent={<ModalWithStepperContent services={t.services}>
                            Step content goes here
                        </ModalWithStepperContent>} primaryButtonProps={{
                onClick: Functions.noop,
            }} {...props}/>);
    }
    example("default", () => {
        return render();
    });
    example("with custom footer content", () => {
        return render({
            footerContent: "Custom footer content",
            secondaryButtonLabel: "Not yet",
        });
    });
    example("with long content", () => {
        return render({
            stepContent: (<ModalWithStepperContent services={t.services}>
                        <VStack align="stretch" className="ModalWithStepperExamples-longContent" justify="space-between">
                            <Typography size="medium">Some content here</Typography>
                            <Typography size="medium">More content (keep scrolling 👇)</Typography>
                            <Typography size="medium">Thanks for reading</Typography>
                        </VStack>
                    </ModalWithStepperContent>),
        });
    });
    example("sample interactive steps", () => {
        return (<ExampleModalWithStepper headingText="Create a goal" onDismiss={Functions.noop} services={t.services} steps={[
                {
                    title: "Goal type",
                    onClick: Functions.noop,
                },
                {
                    title: "Owner & access",
                    onClick: Functions.noop,
                },
                {
                    title: "A step name should be two lines max",
                    onClick: Functions.noop,
                },
                {
                    title: "Time period",
                    onClick: Functions.noop,
                },
                {
                    title: "There should be five steps max",
                    onClick: Functions.noop,
                },
            ]}/>);
    });
    example("Non dismissable", () => {
        return (<ExampleModalWithStepper headingText="Test" services={t.services} steps={[
                {
                    title: "Step 1",
                    onClick: Functions.noop,
                },
                {
                    title: "Step 2",
                    onClick: Functions.noop,
                },
            ]}/>);
    });
});
