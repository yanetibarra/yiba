import { ModalTabListPresentation, type ModalTabListPresentationProps, } from "asana/web/ui/modal/modal_core/modal_tab_list_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TabListBase } from "asana/web/ui/tabs/base/tab_list_base";
import type { TabStateState } from "asana/web/ui/tabs/state/tab_state";
import React from "react";
export interface ModalTabListProps extends ModalTabListPresentationProps {
    state: TabStateState;
}
export const ModalTabList: React.FC<ModalTabListProps> = ({ state, ...presentationProps }) => {
    return (<TabListBase {...presentationProps} as={ModalTabListPresentation} state={state} className={withHighlightSol(presentationProps.className ?? "")}/>);
};
ModalTabList.displayName = "ModalTabList";
