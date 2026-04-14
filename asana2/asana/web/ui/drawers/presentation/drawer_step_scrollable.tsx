import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Spacing, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { DynamicBorderScrollable } from "asana/web/ui/scrollable/dynamic_border_scrollable";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface CanScroll {
    up: boolean;
    down: boolean;
}
export interface DrawerStepScrollableProps {
    services: UiServiceSet;
    children: React.ReactNode;
    onChange: (canScroll: CanScroll) => void;
}
export const DrawerStepScrollable: React.FC<DrawerStepScrollableProps> = pureComponent<DrawerStepScrollableProps>(({ services, children, onChange }) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    const [localCanScroll, setLocalCanScroll] = React.useState<CanScroll>({
        up: false,
        down: false,
    });
    React.useEffect(() => {
        onChange(localCanScroll);
    }, [localCanScroll, onChange]);
    return (<DynamicBorderScrollable className="DrawerStepScrollable-scrollable" contentClassName={cx("DrawerStepScrollable-scrollingContent", {
            "DrawerStepScrollable-scrollingContent--spacingSmall": solPlaygroundTuningContext?.spacing === Spacing.Small,
            "DrawerStepScrollable-scrollingContent--spacingLarge": solPlaygroundTuningContext?.spacing === Spacing.Large,
        })} services={services} renderScrollable={scrollableProps => <Scrollable {...scrollableProps}/>}>
                {({ canScrollUp, canScrollDown }) => {
            if (canScrollUp !== localCanScroll.up ||
                canScrollDown !== localCanScroll.down) {
                setLocalCanScroll({ up: canScrollUp, down: canScrollDown });
            }
            return children;
        }}
            </DynamicBorderScrollable>);
});
DrawerStepScrollable.displayName = "DrawerStepScrollable";
