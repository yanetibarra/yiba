import { createStateValueComponent } from "asana/web/ui/util/create_state_value_component";
import React from "react";
export interface SwitchStateProps {
    initialChecked?: boolean;
}
export interface SwitchStateState {
    checked: boolean;
    setChecked: (checked: boolean) => void;
}
export const useSwitchState = ({ initialChecked = false, }: SwitchStateProps = {}): SwitchStateState => {
    const [checked, setChecked] = React.useState<SwitchStateState["checked"]>(initialChecked);
    return { checked, setChecked };
};
export const SwitchState: React.MemoExoticComponent<(props: SwitchStateProps & {
    children: (state: SwitchStateState) => React.ReactNode;
}) => JSX.Element> = createStateValueComponent(useSwitchState);
SwitchState.displayName = "SwitchState";
