import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { BoardMiniIcon } from "asana/web/ui/icons/board_mini_icon";
import { CalendarMiniIcon } from "asana/web/ui/icons/calendar_mini_icon";
import { ListViewMiniIcon } from "asana/web/ui/icons/list_view_mini_icon";
import { ButtonSegmentGroupPresentation } from "asana/web/ui/segmented_control/presentation/button_segment_group_presentation";
import { ButtonSegmentPresentation, type ButtonSegmentPresentationOptions, type ButtonSegmentPresentationSize, } from "asana/web/ui/segmented_control/presentation/button_segment_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
interface ExampleButtonSegmentProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    icon?: ButtonSegmentPresentationOptions["icon"];
    isDisabled?: boolean;
    isSelected?: boolean;
    services: UiServiceSet;
    size?: ButtonSegmentPresentationSize;
}
const ExampleButtonSegment = React.forwardRef<HTMLDivElement, ExampleButtonSegmentProps>(({ children, icon, isDisabled, isSelected, services, size, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        ref,
        services,
        isDisabled,
    });
    return (<ButtonSegmentPresentation {...buttonBase} icon={icon} isDisabled={isDisabled} isSelected={isSelected} services={services} size={size}>
                {children}
            </ButtonSegmentPresentation>);
});
ExampleButtonSegment.displayName = "ExampleButtonSegment";
examplesSuite({
    name: "ButtonSegmentGroupPresentation",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    suite("Basic", () => {
        example("Two options", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex}>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            List
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Board
                        </ExampleButtonSegment>
                    </ButtonSegmentGroupPresentation>);
        });
        example("Three options", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex}>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            Day
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Week
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)}>
                            Month
                        </ExampleButtonSegment>
                    </ButtonSegmentGroupPresentation>);
        });
        example("Four options", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex}>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            All
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Active
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)}>
                            Completed
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 3} onClick={() => setSelectedIndex(3)}>
                            Archived
                        </ExampleButtonSegment>
                    </ButtonSegmentGroupPresentation>);
        });
    });
    suite("States", () => {
        example("With disabled option", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex}>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            Option 1
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 1} isDisabled>
                            Option 2 (disabled)
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)}>
                            Option 3
                        </ExampleButtonSegment>
                    </ButtonSegmentGroupPresentation>);
        });
    });
    suite("With icons", () => {
        example("Icon and label", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex}>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)} icon={<ListViewMiniIcon />}>
                            List
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)} icon={<BoardMiniIcon />}>
                            Board
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)} icon={<CalendarMiniIcon />}>
                            Calendar
                        </ExampleButtonSegment>
                    </ButtonSegmentGroupPresentation>);
        });
        example("Icon only", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex}>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)} icon={<ListViewMiniIcon />}/>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)} icon={<BoardMiniIcon />}/>
                        <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)} icon={<CalendarMiniIcon />}/>
                    </ButtonSegmentGroupPresentation>);
        });
    });
    suite("Sizes", () => {
        example("Small", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} size="small">
                        <ExampleButtonSegment services={t.services} size="small" isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            List
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} size="small" isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Board
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} size="small" isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)}>
                            Calendar
                        </ExampleButtonSegment>
                    </ButtonSegmentGroupPresentation>);
        });
        example("Medium (default)", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} size="medium">
                        <ExampleButtonSegment services={t.services} size="medium" isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            List
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} size="medium" isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Board
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} size="medium" isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)}>
                            Calendar
                        </ExampleButtonSegment>
                    </ButtonSegmentGroupPresentation>);
        });
        example("Large", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} size="large">
                        <ExampleButtonSegment services={t.services} size="large" isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            List
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} size="large" isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Board
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} size="large" isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)}>
                            Calendar
                        </ExampleButtonSegment>
                    </ButtonSegmentGroupPresentation>);
        });
        example("XLarge", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} size="xlarge">
                        <ExampleButtonSegment services={t.services} size="xlarge" isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            List
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} size="xlarge" isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Board
                        </ExampleButtonSegment>
                        <ExampleButtonSegment services={t.services} size="xlarge" isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)}>
                            Calendar
                        </ExampleButtonSegment>
                    </ButtonSegmentGroupPresentation>);
        });
    });
    suite("Layout", () => {
        example("Stretched to fill container", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<div style={{ width: 400 }}>
                        <ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} style={{ width: "100%" }}>
                            <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                                List
                            </ExampleButtonSegment>
                            <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                                Board
                            </ExampleButtonSegment>
                            <ExampleButtonSegment services={t.services} isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)}>
                                Calendar
                            </ExampleButtonSegment>
                        </ButtonSegmentGroupPresentation>
                    </div>);
        });
    });
});
