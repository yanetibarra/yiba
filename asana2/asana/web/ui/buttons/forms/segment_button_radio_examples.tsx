import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SegmentButtonRadio } from "asana/web/ui/buttons/forms/segment_button_radio";
import { BoardMiniIcon } from "asana/web/ui/icons/board_mini_icon";
import { CalendarMiniIcon } from "asana/web/ui/icons/calendar_mini_icon";
import { ListViewMiniIcon } from "asana/web/ui/icons/list_view_mini_icon";
import { ButtonSegmentGroupPresentation } from "asana/web/ui/segmented_control/presentation/button_segment_group_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SegmentButtonRadio",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    suite("Basic", () => {
        example("Two options", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} role="radiogroup">
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            List
                        </SegmentButtonRadio>
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Board
                        </SegmentButtonRadio>
                    </ButtonSegmentGroupPresentation>);
        });
        example("Three options", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} role="radiogroup">
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            Day
                        </SegmentButtonRadio>
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Week
                        </SegmentButtonRadio>
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)}>
                            Month
                        </SegmentButtonRadio>
                    </ButtonSegmentGroupPresentation>);
        });
    });
    suite("States", () => {
        example("With disabled option", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} role="radiogroup">
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            Option 1
                        </SegmentButtonRadio>
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 1} isDisabled onClick={() => setSelectedIndex(1)}>
                            Option 2 (disabled)
                        </SegmentButtonRadio>
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)}>
                            Option 3
                        </SegmentButtonRadio>
                    </ButtonSegmentGroupPresentation>);
        });
    });
    suite("With icons", () => {
        example("Icon and label", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} role="radiogroup">
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)} icon={<ListViewMiniIcon />}>
                            List
                        </SegmentButtonRadio>
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)} icon={<BoardMiniIcon />}>
                            Board
                        </SegmentButtonRadio>
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)} icon={<CalendarMiniIcon />}>
                            Calendar
                        </SegmentButtonRadio>
                    </ButtonSegmentGroupPresentation>);
        });
        example("Icon only", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} role="radiogroup">
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)} icon={<ListViewMiniIcon />} aria-label="List view"/>
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)} icon={<BoardMiniIcon />} aria-label="Board view"/>
                        <SegmentButtonRadio services={t.services} isSelected={selectedIndex === 2} onClick={() => setSelectedIndex(2)} icon={<CalendarMiniIcon />} aria-label="Calendar view"/>
                    </ButtonSegmentGroupPresentation>);
        });
    });
    suite("Sizes", () => {
        example("Small", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} size="small" role="radiogroup">
                        <SegmentButtonRadio services={t.services} size="small" isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            List
                        </SegmentButtonRadio>
                        <SegmentButtonRadio services={t.services} size="small" isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Board
                        </SegmentButtonRadio>
                    </ButtonSegmentGroupPresentation>);
        });
        example("Medium (default)", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} size="medium" role="radiogroup">
                        <SegmentButtonRadio services={t.services} size="medium" isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            List
                        </SegmentButtonRadio>
                        <SegmentButtonRadio services={t.services} size="medium" isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Board
                        </SegmentButtonRadio>
                    </ButtonSegmentGroupPresentation>);
        });
        example("Large", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} size="large" role="radiogroup">
                        <SegmentButtonRadio services={t.services} size="large" isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            List
                        </SegmentButtonRadio>
                        <SegmentButtonRadio services={t.services} size="large" isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Board
                        </SegmentButtonRadio>
                    </ButtonSegmentGroupPresentation>);
        });
        example("XLarge", () => {
            const [selectedIndex, setSelectedIndex] = React.useState(0);
            return (<ButtonSegmentGroupPresentation services={t.services} selectedIndex={selectedIndex} size="xlarge" role="radiogroup">
                        <SegmentButtonRadio services={t.services} size="xlarge" isSelected={selectedIndex === 0} onClick={() => setSelectedIndex(0)}>
                            List
                        </SegmentButtonRadio>
                        <SegmentButtonRadio services={t.services} size="xlarge" isSelected={selectedIndex === 1} onClick={() => setSelectedIndex(1)}>
                            Board
                        </SegmentButtonRadio>
                    </ButtonSegmentGroupPresentation>);
        });
    });
});
