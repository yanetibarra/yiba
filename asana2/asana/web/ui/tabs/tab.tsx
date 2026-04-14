import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TabBase } from "asana/web/ui/tabs/base/tab_base";
import type { TabStateState } from "asana/web/ui/tabs/state/tab_state";
import { type TabPresentationProps, TabPresentation } from "asana/web/ui/tabs/tab_presentation";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export interface TabProps extends Pick<TabPresentationProps, "children" | "className" | "id" | "label" | "onClick" | "aria-label"> {
    state: TabStateState;
}
export const Tab: React.ForwardRefComponent<HTMLDivElement, TabProps> = React.forwardRef<HTMLDivElement, TabProps>(({ id: idProp, state, ...domProps }: TabProps, ref: React.Ref<HTMLDivElement>) => {
    const defaultId = UniqueId.useUniqueId();
    const id = idProp ?? defaultId;
    return (<TabBase {...domProps} ref={ref} as={TabPresentation} isSelected={id === state.selectedId} state={state} id={id} className={withHighlightSol(domProps.className ?? "")}/>);
});
Tab.displayName = "Tab";
