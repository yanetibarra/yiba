import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as BreakpointContext from "asana/web/ui/breakpoint/internal/breakpoint_context";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { FilterMiniIcon } from "asana/web/ui/icons/filter_mini_icon";
import { GroupByMiniIcon } from "asana/web/ui/icons/group_by_mini_icon";
import { SortMiniIcon } from "asana/web/ui/icons/sort_mini_icon";
import { Align } from "asana/web/ui/layer_core/anchored_layer_renderer";
import { LayerBoxStructure } from "asana/web/ui/layer_core/layer_box_structure";
import { DialogAnchor } from "asana/web/ui/non_modal_dialog/dialog_anchor";
import { NonModalDialog } from "asana/web/ui/non_modal_dialog/non_modal_dialog";
import { FilterTrain } from "asana/web/ui/toolbar/filter_toggle_buttons/filter_train";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import { useRef, useState } from "react";
examplesSuite({ name: "FilterTrain" }, s => s.install(uiServiceSet), t => {
    const renderMobileExamples = ({ icon, getLabel, }: {
        icon: React.ReactElement;
        getLabel: (count: number) => string;
    }) => {
        example("mobile, default", () => (<BreakpointContext.Context.Provider value="mobile">
                    <FilterTrain icon={icon} isPressed={false} onClick={() => { }} onClear={() => { }} services={t.services}>
                        {getLabel(0)}
                    </FilterTrain>
                </BreakpointContext.Context.Provider>));
        example("mobile, with applied filters", () => (<BreakpointContext.Context.Provider value="mobile">
                    <FilterTrain icon={icon} isPressed onClick={() => { }} onClear={() => { }} services={t.services}>
                        {getLabel(1)}
                    </FilterTrain>
                </BreakpointContext.Context.Provider>));
        example("mobile, disabled", () => (<BreakpointContext.Context.Provider value="mobile">
                    <FilterTrain icon={icon} isPressed={false} isDisabled onClick={() => { }} onClear={() => { }} services={t.services}>
                        {getLabel(0)}
                    </FilterTrain>
                </BreakpointContext.Context.Provider>));
    };
    const renderExamples = ({ icon, getLabel, }: {
        icon: React.ReactElement;
        getLabel: (count: number) => string;
    }) => {
        example("default", () => (<FilterTrain icon={icon} isPressed={false} onClick={() => { }} onClear={() => { }} services={t.services}>
                    {getLabel(0)}
                </FilterTrain>));
        example("with applied filters", () => (<FilterTrain icon={icon} isPressed onClick={() => { }} onClear={() => { }} services={t.services}>
                    {getLabel(1)}
                </FilterTrain>));
        example("disabled", () => (<FilterTrain icon={icon} isPressed={false} isDisabled onClick={() => { }} onClear={() => { }} services={t.services}>
                    {getLabel(0)}
                </FilterTrain>));
        example("disabled with applied filters", () => (<FilterTrain icon={icon} isPressed isDisabled onClick={() => { }} onClear={() => { }} services={t.services}>
                    {getLabel(1)}
                </FilterTrain>));
        example("with dialog", () => {
            const [counter, setCounter] = useState(0);
            const buttonRef = useRef<HTMLDivElement>(null);
            const focusAnchor = () => buttonRef.current?.focus();
            return (<DialogAnchor focusAnchor={focusAnchor} services={t.services} renderAnchor={anchorProps => (<FilterTrain {...anchorProps} icon={icon} isPressed={counter > 0} onClear={() => setCounter(0)} services={t.services} ref={buttonRef}>
                                {getLabel(counter)}
                            </FilterTrain>)} renderDialog={dialogProps => (<NonModalDialog {...dialogProps} services={t.services} aria-label="Filter dialog">
                                <LayerBoxStructure className="FilterTrainExamples-dialog">
                                    <PrimaryButton onClick={() => setCounter(counter + 1)} services={t.services} size="medium">
                                        Increment counter
                                    </PrimaryButton>
                                </LayerBoxStructure>
                            </NonModalDialog>)} layerAlign={Align.End}/>);
        });
    };
    suite("as filter", () => {
        renderExamples({
            icon: <FilterMiniIcon />,
            getLabel: count => {
                const { tx } = t.services.localization;
                return count > 0 ? tx("Filters: {count}", { count }) : tx("Filter [verb]");
            },
        });
        renderMobileExamples({
            icon: <FilterMiniIcon />,
            getLabel: count => {
                const { tx } = t.services.localization;
                return count > 0 ? tx("Filters: {count}", { count }) : tx("Filter [verb]");
            },
        });
    });
    suite("as sort", () => {
        renderExamples({
            icon: <SortMiniIcon />,
            getLabel: count => {
                const { tx } = t.services.localization;
                return count > 0 ? tx("Sorts: {count}", { count }) : tx("Sort [verb]");
            },
        });
        renderMobileExamples({
            icon: <SortMiniIcon />,
            getLabel: count => {
                const { tx } = t.services.localization;
                return count > 0 ? tx("Sorts: {count}", { count }) : tx("Sort [verb]");
            },
        });
    });
    suite("as group by", () => {
        renderExamples({
            icon: <GroupByMiniIcon />,
            getLabel: count => {
                const { tx } = t.services.localization;
                return count > 0 ? tx("Groups: {count}", { count }) : tx("Group [verb]");
            },
        });
        renderMobileExamples({
            icon: <GroupByMiniIcon />,
            getLabel: count => {
                const { tx } = t.services.localization;
                return count > 0 ? tx("Groups: {count}", { count }) : tx("Group [verb]");
            },
        });
    });
});
