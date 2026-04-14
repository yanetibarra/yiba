import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Label } from "asana/web/ui/forms/label/label";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { ModalWrapper, type ModalWrapperProps } from "asana/web/ui/modal/modal_core/modal_wrapper";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "ModalWrapper",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalWrapperProps> = {}) {
        const size = props.size || "small";
        return (<ModalWrapper headingId={"asdf" + size} children="Any configuration of modal components can be rendered here" isLoading={false} onDismiss={Functions.noop} services={t.services} size={size} {...props}/>);
    }
    (["xsmall", "small", "medium", "large", "xlarge"] as const).map(size => {
        example(`size: ${size}`, () => {
            return render({ size });
        });
    });
    example("with an autofocused field", () => {
        const modalDescriptionId = "hidden-description";
        const children = (<>
                    <p id={modalDescriptionId}>
                        This is a modal about lorem ipsum dolor and sit amet consectetur.{" "}
                        <strong>
                            This paragraph will be read aloud by a screen reader when the user opens
                            the modal and focuses the input.
                        </strong>
                    </p>
                    <br />
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vel, cupiditate
                        optio?
                    </p>
                    <br />
                    <Label htmlFor="text-input" services={t.services}>
                        Important field
                    </Label>
                    <TextInput id="text-input" autoFocus services={t.services} value="Autofocus will be enabled on this input when the modal opens"/>
                </>);
        return render({
            "aria-describedby": modalDescriptionId,
            size: "small",
            children,
        });
    });
});
