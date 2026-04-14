import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Select } from "asana/web/ui/forms/selects/select/select";
import { MultiSelectItem } from "asana/web/ui/forms/selects/select_item/multi_select_item";
import { SingleSelectItem } from "asana/web/ui/forms/selects/select_item/single_select_item";
import { SelectSeparator } from "asana/web/ui/forms/selects/util/select_separator";
import { PencilIcon } from "asana/web/ui/icons/pencil_icon";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "Select",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    interface SingleSelectListboxStateProps {
        render: (state: {
            selectedId?: string | null;
            select: (selectedId: string | null) => void;
            toggleSelection: (id: string) => void;
        }) => React.ReactNode;
        initialSelectedId?: string | null;
    }
    const SingleSelectListboxState: React.FC<SingleSelectListboxStateProps> = ({ render, initialSelectedId, }) => {
        const [selectedId, setSelectedId] = React.useState(initialSelectedId);
        const toggleSelection = (id: string) => {
            setSelectedId(prev => {
                if (prev === id) {
                    return null;
                }
                return id;
            });
        };
        return <>{render({ selectedId, select: setSelectedId, toggleSelection })}</>;
    };
    interface MultiSelectListboxStateProps {
        render: (state: {
            selectedIds: string[];
            toggleSelection: (id: string) => void;
        }) => React.ReactNode;
    }
    const MultiSelectListboxState: React.FC<MultiSelectListboxStateProps> = ({ render }) => {
        const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
        const toggleSelection = (id: string) => {
            setSelectedIds(prev => {
                if (prev.includes(id)) {
                    return prev.filter(x => x !== id);
                }
                return [...prev, id];
            });
        };
        return (<>
                    {render({
                selectedIds,
                toggleSelection,
            })}
                </>);
    };
    example("single select", () => {
        const { services } = t;
        const optionItemIds = [
            UniqueId.claim(),
            UniqueId.claim(),
            UniqueId.claim(),
            UniqueId.claim(),
        ];
        return (<SingleSelectListboxState initialSelectedId={optionItemIds[0]} render={({ selectedId, select }) => (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                            <SingleSelectItem id={optionItemIds[0]} onItemSelect={() => select(optionItemIds[0])} services={services} isSelected={optionItemIds[0] === selectedId} parentFileName="select_examples.tsx">
                                Option item 1
                            </SingleSelectItem>
                            <SingleSelectItem id={optionItemIds[1]} onItemSelect={() => select(optionItemIds[1])} services={services} isSelected={optionItemIds[1] === selectedId} parentFileName="select_examples.tsx">
                                Option item 2
                            </SingleSelectItem>
                            <SingleSelectItem id={optionItemIds[2]} onItemSelect={() => select(optionItemIds[2])} services={services} isSelected={optionItemIds[2] === selectedId} parentFileName="select_examples.tsx">
                                Option item 3
                            </SingleSelectItem>
                            <SingleSelectItem id={optionItemIds[3]} services={services} isSelected={false} isDisabled parentFileName="select_examples.tsx">
                                Option item 4 (disabled)
                            </SingleSelectItem>
                        </Select>)}/>);
    });
    example("multi select, with constrained height and width", () => {
        const { services } = t;
        const optionItemIds = [
            UniqueId.claim(),
            UniqueId.claim(),
            UniqueId.claim(),
            UniqueId.claim(),
            UniqueId.claim(),
            UniqueId.claim(),
            UniqueId.claim(),
        ];
        return (<MultiSelectListboxState render={({ selectedIds, toggleSelection }) => {
                return (<Select onHide={() => { }} focusOnMount={false} services={services} className="SelectExamples-constrainedMenu" selectionType="multi">
                                <MultiSelectItem id={optionItemIds[0]} onItemSelect={() => toggleSelection(optionItemIds[0])} services={services} isSelected={selectedIds.includes(optionItemIds[0])} parentFileName="select_examples.tsx">
                                    Option item 1
                                </MultiSelectItem>
                                <MultiSelectItem id={optionItemIds[1]} onItemSelect={() => toggleSelection(optionItemIds[1])} services={services} isSelected={selectedIds.includes(optionItemIds[1])} parentFileName="select_examples.tsx">
                                    Option item 2
                                </MultiSelectItem>
                                <MultiSelectItem id={optionItemIds[2]} onItemSelect={() => toggleSelection(optionItemIds[2])} services={services} isSelected={selectedIds.includes(optionItemIds[2])} parentFileName="select_examples.tsx">
                                    Option item 3
                                </MultiSelectItem>
                                <MultiSelectItem id={optionItemIds[3]} onItemSelect={() => toggleSelection(optionItemIds[3])} services={services} isSelected={selectedIds.includes(optionItemIds[3])} parentFileName="select_examples.tsx">
                                    Option item 4
                                </MultiSelectItem>
                                <SelectSeparator />
                                <MultiSelectItem id={optionItemIds[4]} onItemSelect={() => toggleSelection(optionItemIds[4])} services={services} isSelected={selectedIds.includes(optionItemIds[4])} parentFileName="select_examples.tsx">
                                    Option item 5 with a long name
                                </MultiSelectItem>
                                <MultiSelectItem id={optionItemIds[5]} onItemSelect={() => toggleSelection(optionItemIds[5])} services={services} isSelected={selectedIds.includes(optionItemIds[5])} rightIcon={<PencilIcon />} parentFileName="select_examples.tsx">
                                    Option item 6 with a long name and no description
                                </MultiSelectItem>
                                <MultiSelectItem id={optionItemIds[6]} onItemSelect={() => toggleSelection(optionItemIds[6])} services={services} isSelected={selectedIds.includes(optionItemIds[6])} rightIcon={<PencilIcon />} description="And a description" parentFileName="select_examples.tsx">
                                    Option item 7 with a super long name
                                </MultiSelectItem>
                            </Select>);
            }}/>);
    });
});
