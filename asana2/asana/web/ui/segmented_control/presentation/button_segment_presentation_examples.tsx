import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ListViewMiniIcon } from "asana/web/ui/icons/list_view_mini_icon";
import { ButtonSegmentPresentation, type ButtonSegmentPresentationProps, } from "asana/web/ui/segmented_control/presentation/button_segment_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ButtonSegmentPresentation",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props: Omit<ButtonSegmentPresentationProps, "services">) {
        return <ButtonSegmentPresentation services={t.services} {...props}/>;
    }
    suite("States", () => {
        example("Unselected", () => {
            return render({
                children: "Option",
            });
        });
        example("Selected", () => {
            return render({
                children: "Option",
                isSelected: true,
            });
        });
        example("Disabled", () => {
            return render({
                children: "Option",
                isDisabled: true,
            });
        });
        example("Disabled and selected", () => {
            return render({
                children: "Option",
                isSelected: true,
                isDisabled: true,
            });
        });
    });
    suite("With icon", () => {
        example("Icon and label", () => {
            return render({
                children: "List",
                icon: <ListViewMiniIcon />,
            });
        });
        example("Icon only", () => {
            return render({
                icon: <ListViewMiniIcon />,
            });
        });
        example("Icon and label selected", () => {
            return render({
                children: "List",
                icon: <ListViewMiniIcon />,
                isSelected: true,
            });
        });
    });
    suite("Sizes", () => {
        example("Small", () => {
            return render({
                children: "Option",
                size: "small",
            });
        });
        example("Medium (default)", () => {
            return render({
                children: "Option",
                size: "medium",
            });
        });
        example("Large", () => {
            return render({
                children: "Option",
                size: "large",
            });
        });
        example("XLarge", () => {
            return render({
                children: "Option",
                size: "xlarge",
            });
        });
    });
});
