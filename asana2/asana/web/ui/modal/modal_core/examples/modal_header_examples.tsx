import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { ArrowLeftIcon } from "asana/web/ui/icons/arrow_left_icon";
import { InfoIcon } from "asana/web/ui/icons/info_icon";
import { ModalHeader, type ModalHeaderProps } from "asana/web/ui/modal/modal_core/modal_header";
import { ExampleModalContainer } from "luna/web/example_views/example_modal_container";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "ModalHeader",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalHeaderProps> = {}) {
        const children = (<ModalHeader isBorderHidden={false} headingId="something-unique" headingText="Edit project details" isLoading={false} onDismiss={Functions.noop} services={t.services} size={props.size || "small"} {...props}/>);
        return (<ExampleModalContainer size={props.size || "small"}>
                    {children}
                </ExampleModalContainer>);
    }
    example("no border", () => {
        return render({ isBorderHidden: true });
    });
    example("without onDismiss", () => {
        return render({ onDismiss: undefined });
    });
    example("isLoading: true", () => {
        return render({ isLoading: true });
    });
    example("with additional right buttons", () => {
        return render({
            renderAdditionalRightButtons: () => (<SubtleIconButton services={t.services} icon={<InfoIcon size="small"/>} aria-label="info"/>),
        });
    });
    example("with left button", () => {
        return render({
            leftButton: (<SubtleIconButton aria-label="go back" icon={<ArrowLeftIcon />} services={t.services}/>),
        });
    });
    (["small", "medium", "large", "xlarge"] as const).map(size => {
        example(`size: ${size}`, () => {
            return render({ size });
        });
        example(`size: ${size} with a super long heading`, () => {
            return render({
                headingId: "something-unique-2",
                headingText: size === "large"
                    ? "Large modals will truncate headers here but if it does this often, reconsider the copy"
                    : "Edit details for Project With A Super Long Name That It Will Probably Truncate",
                size,
            });
        });
    });
});
