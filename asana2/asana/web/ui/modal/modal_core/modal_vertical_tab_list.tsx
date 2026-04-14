import { ModalVerticalTabListPresentation, type ModalVerticalTabListPresentationProps, } from "asana/web/ui/modal/modal_core/modal_vertical_tab_list_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TabListBase } from "asana/web/ui/tabs/base/tab_list_base";
import type { TabStateState } from "asana/web/ui/tabs/state/tab_state";
import React from "react";
export interface ModalVerticalTabListProps extends ModalVerticalTabListPresentationProps {
    state: TabStateState;
}
export const ModalVerticalTabList: React.FC<ModalVerticalTabListProps> = ({ state, ...presentationProps }) => {
    return (<TabListBase {...presentationProps} as={ModalVerticalTabListPresentation} state={state} className={withHighlightSol(presentationProps.className ?? "")}/>);
};
ModalVerticalTabList.displayName = "ModalVerticalTabList";
