import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type * as ModalPropTypes from "asana/web/ui/modal/modal_core/interfaces/modal_prop_types";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers/index";
import React from "react";
export interface ModalContentProps {
    className?: string;
    children?: React.ReactNode;
    scrollableRef?: React.RefObject<Scrollable>;
    isScrollable?: boolean | null;
    size: ModalPropTypes.ModalSize;
    services: UiServiceSet;
}
export const ModalContent: React.FC<ModalContentProps> = (props: ModalContentProps) => {
    const className = cx("ModalContent", `ModalContent--size${capitalize(props.size)}`, props.className);
    const isScrollable = props.isScrollable ?? true;
    return isScrollable ? (<Scrollable className={withHighlightSol(className)} services={props.services} ref={props.scrollableRef}>
            {props.children}
        </Scrollable>) : (<div className={withHighlightSol(className)}>{props.children}</div>);
};
ModalContent.displayName = "ModalContent";
