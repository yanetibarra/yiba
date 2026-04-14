import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { FormElementButton } from "asana/web/ui/forms/form_element_button";
import { Select } from "asana/web/ui/forms/selects/select/select";
import { SingleSelectItem } from "asana/web/ui/forms/selects/select_item/single_select_item";
import { SelectAnchor } from "asana/web/ui/forms/selects/util/select_anchor";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { ColumnheaderBase } from "asana/web/ui/grids/base/columnheader_base";
import { GridBase } from "asana/web/ui/grids/base/grid_base";
import { GridcellBase } from "asana/web/ui/grids/base/gridcell_base";
import { RowBase } from "asana/web/ui/grids/base/row_base";
import { RowheaderBase } from "asana/web/ui/grids/base/rowheader_base";
import { useGridState } from "asana/web/ui/grids/state/grid_state";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { ConditionalTooltipAnchor } from "asana/web/ui/tooltip/conditional_tooltip_anchor/conditional_tooltip_anchor";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import cx from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "GridPattern",
    category: "Sol grids",
}, s => s.install(uiServiceSet), t => {
    example("unstyled grid", () => {
        return <UnstyledGridExample services={t.services}/>;
    });
    example("simple grid", () => {
        return <SimpleGridExample services={t.services}/>;
    });
    example("with row and column headers", () => {
        return <WithRowAndColumnHeadersExample services={t.services}/>;
    });
    example("with disabled cells, which have a tooltip", () => {
        return <DisabledGridExample services={t.services}/>;
    });
    example("with interactive elements in cells", () => {
        return <InteractiveGridExample services={t.services}/>;
    });
});
const UnstyledGridExample: React.FC<{
    services: UiServiceSet;
}> = ({ services }) => {
    const state = useGridState({ services });
    return (<GridBase state={state}>
            {[0, 1, 2].map(rowIndex => (<RowBase key={rowIndex} state={state}>
                    {[0, 1, 2].map(colIndex => (<GridcellBase key={`${rowIndex}-${colIndex}`} state={state}>
                            {`${rowIndex},${colIndex}`}
                        </GridcellBase>))}
                </RowBase>))}
        </GridBase>);
};
const SimpleGridExample: React.FC<{
    services: UiServiceSet;
}> = ({ services }) => {
    const items = [
        ["A1", "B1", "C1"],
        ["A2", "B2", "C2"],
        ["A3", "B3", "C3"],
    ];
    const state = useGridState({ services });
    return (<GridBase state={state} as={VStack} gap="spacing-8">
            {items.map((row, rowIndex) => (<RowBase key={rowIndex} state={state} as={HStack} gap="spacing-8" justify="space-between">
                    {row.map((cell, colIndex) => (<GridcellBase key={`${rowIndex}-${colIndex}`} state={state} className="GridPatternExamples-cell">
                            {cell}
                        </GridcellBase>))}
                </RowBase>))}
        </GridBase>);
};
const priorities = ["High", "Medium", "Low"];
const InteractiveGridExample: React.FC<{
    services: UiServiceSet;
}> = ({ services }) => {
    const [textValues, setTextValues] = React.useState<string[]>(["Task 1", "Task 2", "Task 3"]);
    const [prioritySelections, setPrioritySelections] = React.useState<string[]>(priorities);
    const state = useGridState({ services });
    const handleTextChange = (index: number, value: string) => {
        setTextValues(prev => prev.map((v, i) => (i === index ? value : v)));
    };
    const handlePriorityChange = (index: number, value: string) => {
        setPrioritySelections(prev => prev.map((v, i) => (i === index ? value : v)));
    };
    return (<GridBase state={state} className="GridPatternExamples--table">
            {[0, 1, 2].map(index => (<RowBase key={index} state={state} className="GridPatternExamples-row">
                    <GridcellBase state={state} className="GridPatternExamples-cell">
                        <TextInput services={services} value={textValues[index]} onChange={e => handleTextChange(index, e.target.value)} inputSize="small"/>
                    </GridcellBase>
                    <GridcellBase state={state} className="GridPatternExamples-cell">
                        <PrioritySelect value={prioritySelections[index]} onChange={value => handlePriorityChange(index, value)} services={services}/>
                    </GridcellBase>
                    <GridcellBase state={state} className="GridPatternExamples-cell">
                        -
                    </GridcellBase>
                </RowBase>))}
        </GridBase>);
};
const DisabledGridExample: React.FC<{
    services: UiServiceSet;
}> = ({ services }) => {
    const items = [
        ["A1", "B1", "C1"],
        ["A2", "B2", "C2"],
        ["A3", "B3", "C3"],
    ];
    const state = useGridState({ services });
    const isCellEnabled = (rowIndex: number, colIndex: number) => {
        return rowIndex === 0 || colIndex === 0;
    };
    const tooltipText = "Cells beyond the first row and column are disabled";
    return (<GridBase state={state} as={VStack} gap="spacing-8">
            {items.map((row, rowIndex) => (<RowBase key={rowIndex} state={state} as={HStack} gap="spacing-8" justify="space-between">
                    {row.map((cell, colIndex) => {
                const isDisabled = !isCellEnabled(rowIndex, colIndex);
                return (<ConditionalTooltipAnchor key={`${rowIndex}-${colIndex}`} services={services} isTooltipEnabled={isDisabled} layer={<Tooltip services={services}>{tooltipText}</Tooltip>}>
                                <GridcellBase key={`${rowIndex}-${colIndex}`} state={state} className={cx("GridPatternExamples-cell", {
                        "GridPatternExamples-cell--disabled": isDisabled,
                    })} disabled={isDisabled}>
                                    {cell}
                                </GridcellBase>
                            </ConditionalTooltipAnchor>);
            })}
                </RowBase>))}
        </GridBase>);
};
const PrioritySelect: React.FC<{
    value: string;
    onChange: (value: string) => void;
    services: UiServiceSet;
}> = ({ value, onChange, services }) => {
    return (<SelectAnchor services={services} renderButton={buttonProps => (<FormElementButton {...buttonProps} services={services} size="small" style="secondary">
                    {value}
                </FormElementButton>)} renderSelect={selectProps => (<Select {...selectProps} services={services} selectionType="single">
                    {priorities.map(option => (<SingleSelectItem key={option} services={services} isSelected={value === option} onItemSelect={() => onChange(option)}>
                            {option}
                        </SingleSelectItem>))}
                </Select>)}/>);
};
const WithRowAndColumnHeadersExample: React.FC<{
    services: UiServiceSet;
}> = ({ services }) => {
    const items = [
        ["Name", "Color", "Size"],
        ["Item 1", "Red", "Small"],
        ["Item 2", "Blue", "Medium"],
        ["Item 3", "Green", "Large"],
    ];
    const state = useGridState({ services });
    const renderCell = (cell: string, rowIndex: number, colIndex: number) => {
        if (rowIndex === 0) {
            return (<ColumnheaderBase key={`${rowIndex}-${colIndex}`} state={state} className="GridPatternExamples-cell">
                    {cell}
                </ColumnheaderBase>);
        }
        else if (colIndex === 0) {
            return (<RowheaderBase key={`${rowIndex}-${colIndex}`} state={state} className="GridPatternExamples-cell">
                    {cell}
                </RowheaderBase>);
        }
        return (<GridcellBase key={`${rowIndex}-${colIndex}`} state={state} className="GridPatternExamples-cell">
                {cell}
            </GridcellBase>);
    };
    return (<GridBase state={state} as={VStack} gap="spacing-8">
            {items.map((row, rowIndex) => (<RowBase key={rowIndex} state={state} as={HStack} gap="spacing-8" justify="space-between">
                    {row.map((cell, colIndex) => renderCell(cell, rowIndex, colIndex))}
                </RowBase>))}
        </GridBase>);
};
