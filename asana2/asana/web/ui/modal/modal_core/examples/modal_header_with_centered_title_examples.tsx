import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { SubtleButton } from "asana/web/ui/buttons/subtle_button";
import { ArrowLeftIcon } from "asana/web/ui/icons/arrow_left_icon";
import { ModalHeaderWithCenteredTitle, type ModalHeaderWithCenteredTitleProps, } from "asana/web/ui/modal/modal_core/modal_header_with_centered_title";
import { ExampleModalContainer } from "luna/web/example_views/example_modal_container";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "ModalHeaderWithCenteredTitle",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalHeaderWithCenteredTitleProps> = {}) {
        const children = (<ModalHeaderWithCenteredTitle headingId="something-unique" headingText="Edit project details" isLoading={false} onDismiss={Functions.noop} leftButton={<SubtleIconButton aria-label="Previous step" icon={<ArrowLeftIcon />} isDisabled={props.isLoading} onClick={Functions.noop} services={t.services}/>} services={t.services} {...props}/>);
        return <ExampleModalContainer size="large">{children}</ExampleModalContainer>;
    }
    example("default", () => {
        return render();
    });
    example("with long title", () => {
        return render({
            headingText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras volutpat dolor in lobortis tincidunt.",
        });
    });
    example("isLoading: true", () => {
        return render({ isLoading: true });
    });
    example("without leftButton", () => {
        return render({ leftButton: undefined });
    });
    example("with large leftButton", () => {
        return render({
            leftButton: (<SubtleButton icon={<ArrowLeftIcon />} size="large" services={t.services}>
                        Browse All Apps
                    </SubtleButton>),
        });
    });
    example("with long title and a large leftButton", () => {
        return render({
            headingText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras volutpat dolor in lobortis tincidunt.",
            leftButton: (<SubtleButton icon={<ArrowLeftIcon />} size="large" services={t.services}>
                        Browse All Apps
                    </SubtleButton>),
        });
    });
    example("without dismiss", () => {
        return render({
            onDismiss: undefined,
        });
    });
    example("without leftButton or dismiss button", () => {
        return render({
            leftButton: undefined,
            onDismiss: undefined,
        });
    });
    example("without border", () => {
        return render({ isBorderHidden: true });
    });
});
