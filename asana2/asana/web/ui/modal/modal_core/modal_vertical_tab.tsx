import { type ModalVerticalTabPresentationProps, ModalVerticalTabPresentation, } from "asana/web/ui/modal/modal_core/modal_vertical_tab_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TabBase } from "asana/web/ui/tabs/base/tab_base";
import type { TabStateState } from "asana/web/ui/tabs/state/tab_state";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export interface TabProps extends Pick<ModalVerticalTabPresentationProps, "label" | "id" | "className" | "services"> {
    state: TabStateState;
}
export const ModalVerticalTab: React.ForwardRefComponent<HTMLDivElement, TabProps> = React.forwardRef<HTMLDivElement, TabProps>(({ id: idProp, state, ...domProps }: TabProps, ref: React.Ref<HTMLDivElement>) => {
    const defaultId = UniqueId.useUniqueId();
    const id = idProp ?? defaultId;
    return (<TabBase {...domProps} ref={ref} as={ModalVerticalTabPresentation} isSelected={id === state.selectedId} state={state} id={id} className={withHighlightSol(domProps.className ?? "")}/>);
});
ModalVerticalTab.displayName = "ModalVerticalTab";
