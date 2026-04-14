import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { PrimaryButtonProps } from "asana/web/ui/buttons/primary_button";
import type { PrimaryDangerButtonProps } from "asana/web/ui/buttons/primary_danger_button";
import type { SecondaryButtonProps } from "asana/web/ui/buttons/secondary_button";
import { CircularLoadingIndicator } from "asana/web/ui/loading_indicator/circular_loading_indicator";
import type * as ModalPropTypes from "asana/web/ui/modal/modal_core/interfaces/modal_prop_types";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers/index";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export type ModalFooter_primaryButton = React.ReactElement<PrimaryButtonProps | PrimaryDangerButtonProps>;
export type ModalFooter_secondaryButton = React.ReactElement<SecondaryButtonProps>;
export interface ModalFooterProps {
    className?: string;
    primaryButton: ModalFooter_primaryButton;
    secondaryButton?: ModalFooter_secondaryButton;
    content?: React.ReactNode;
    isLoading: boolean;
    isBorderHidden: boolean;
    size: ModalPropTypes.ModalSize;
    services: UiServiceSet;
}
const isButtonDisabled = (isDisabled: boolean | null | undefined, isLoading: boolean) => {
    return Maybe.isSome(isDisabled) && isDisabled ? isDisabled : isLoading || false;
};
export const ModalFooter: React.FC<ModalFooterProps> = (props: ModalFooterProps) => {
    return (<HStack align="center" className={withHighlightSol(cx({ "ModalFooter--borderHidden": props.isBorderHidden }, "ModalFooter", `ModalFooter--size${capitalize(props.size)}`, props.className))} justify="end">
            {props.content ? <div className="ModalFooter-content">{props.content}</div> : null}
            {props.secondaryButton
            ? React.cloneElement(props.secondaryButton, {
                className: "ModalFooter-button",
                isDisabled: isButtonDisabled(props.secondaryButton.props.isDisabled, props.isLoading),
                size: "large",
            })
            : null}
            {React.cloneElement(props.primaryButton, {
            className: cx(props.primaryButton.props.className, "ModalFooter-button"),
            isDisabled: isButtonDisabled(props.primaryButton.props.isDisabled, props.isLoading),
            icon: props.isLoading ? (<CircularLoadingIndicator className="ModalFooter-loadingIndicator" size="small" services={props.services}/>) : (props.primaryButton.props.icon),
            size: "large",
        })}
        </HStack>);
};
ModalFooter.displayName = "ModalFooter";
