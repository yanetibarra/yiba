import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { TabIndex, ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useTimeoutOnClick } from "asana/web/ui/util/timeout_on_click";
import React from "react";
export interface UseButtonWithTimeoutProps {
    buttonRef?: React.Ref<ButtonElement>;
    iconAtRest?: React.ReactElement;
    labelAtRest: React.ReactNode;
    iconWhenClicked?: React.ReactElement;
    labelWhenClicked: React.ReactNode;
    "aria-describedby"?: string;
    onClick: React.MouseEventHandler<ButtonElement>;
    isDisabled?: boolean;
    services: UiServiceSet;
}
export const useButtonWithTimeout = (props: UseButtonWithTimeoutProps): {
    ref: React.Ref<ButtonElement>;
    tabIndex: 0;
    isDisabled: boolean;
    onClick: (event: React.MouseEvent<ButtonElement>) => void;
    icon: React.ReactElement<any, string | React.JSXElementConstructor<any>> | undefined;
    children: React.ReactNode;
    "aria-describedby": string | undefined;
    services: UiServiceSet;
} => {
    const { wasRecentlyClicked, setRecentlyClicked, ref } = useTimeoutOnClick(props.services);
    const mergedRef = props.buttonRef ? mergeRefs([ref, props.buttonRef]) : ref;
    const tabIndex: TabIndex = 0;
    const buttonProps = {
        ref: mergedRef as React.Ref<ButtonElement>,
        tabIndex,
        isDisabled: wasRecentlyClicked || !!props.isDisabled,
        onClick: (event: React.MouseEvent<ButtonElement>) => {
            props.onClick(event);
            setRecentlyClicked();
        },
        icon: wasRecentlyClicked ? props.iconWhenClicked : props.iconAtRest,
        children: wasRecentlyClicked ? props.labelWhenClicked : props.labelAtRest,
        "aria-describedby": wasRecentlyClicked ? undefined : props["aria-describedby"],
        services: props.services,
    };
    return buttonProps;
};
export interface UseButtonWithTimeoutInjectedProps {
    ref: React.Ref<ButtonElement>;
    tabIndex: TabIndex;
    isDisabled: boolean;
    onClick: React.MouseEventHandler<ButtonElement>;
    icon?: React.ReactElement;
    children: React.ReactNode;
    "aria-describedby"?: string;
    services: UiServiceSet;
}
export interface UseButtonWithTimeoutClassProps extends UseButtonWithTimeoutProps {
    render: (buttonProps: UseButtonWithTimeoutInjectedProps) => React.ReactNode;
}
export const UseButtonWithTimeout: React.ForwardRefComponent<ButtonElement, UseButtonWithTimeoutClassProps> = React.forwardRef<ButtonElement, UseButtonWithTimeoutClassProps>((props, ref) => {
    const buttonProps = useButtonWithTimeout({ ...props, buttonRef: ref });
    return <>{props.render(buttonProps)}</>;
});
UseButtonWithTimeout.displayName = "UseButtonWithTimeout";
