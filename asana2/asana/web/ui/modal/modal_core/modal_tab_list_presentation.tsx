import type * as ModalPropTypes from "asana/web/ui/modal/modal_core/interfaces/modal_prop_types";
import { HStack } from "asana/web/ui/stack/h_stack";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers/index";
import React from "react";
export interface ModalTabListPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    size: ModalPropTypes.ModalSize;
    children: React.ReactElement<{
        className?: string;
    }>[];
}
export const ModalTabListPresentation: React.ForwardRefComponent<HTMLDivElement, ModalTabListPresentationProps> = React.forwardRef<HTMLDivElement, ModalTabListPresentationProps>(({ className, size, children, ...domProps }, ref) => {
    return (<HStack ref={ref} align="stretch" justify="start" gap="spacing-24" className={cx("ModalTabListPresentation", `ModalTabListPresentation--size${capitalize(size)}`, className)} {...domProps}>
                {children.map(tab => React.cloneElement(tab, {
            className: cx("ModalTabListPresentation-tab", tab.props.className),
        }))}
            </HStack>);
});
ModalTabListPresentation.displayName = "ModalTabListPresentation";
