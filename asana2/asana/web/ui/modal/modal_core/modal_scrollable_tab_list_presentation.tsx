import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type * as ModalPropTypes from "asana/web/ui/modal/modal_core/interfaces/modal_prop_types";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { HStack } from "asana/web/ui/stack/h_stack";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers/index";
import React from "react";
export interface ModalScrollableTabListPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    size: ModalPropTypes.ModalSize;
    services: UiServiceSet;
    children: React.ReactElement<{
        className?: string;
    }>[];
}
export const ModalScrollableTabListPresentation: React.FC<ModalScrollableTabListPresentationProps> = ({ className, size, children, services, ...domProps }) => {
    return (<Scrollable className="ModalScrollableTabListPresentation-scrollable" direction="horizontal" services={services}>
            <HStack align="stretch" justify="start" gap="spacing-24" className={cx("ModalScrollableTabListPresentation", `ModalScrollableTabListPresentation--size${capitalize(size)}`, className)} {...domProps}>
                {children.map((tab, index) => React.cloneElement(tab, {
            key: index,
            className: cx("ModalScrollableTabListPresentation-tab", tab.props.className),
        }))}
            </HStack>
        </Scrollable>);
};
ModalScrollableTabListPresentation.displayName = "ModalScrollableTabListPresentation";
