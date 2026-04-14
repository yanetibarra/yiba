import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface DeprecatedDropdownProps {
    ariaLabelledBy?: string;
    children?: React.ReactNode;
    className?: string;
    id?: string;
    onMouseDown?: React.MouseEventHandler;
    role?: string;
    services: UiServiceSet;
}
export class DeprecatedDropdown extends PureComponent<DeprecatedDropdownProps, {}> {
    static readonly displayName = "DeprecatedDropdown";
    render(): React.ReactNode {
        return (<div id={this.props.id} className={withHighlightSol(cx("DeprecatedDropdown", this.props.className), {
                type: "deprecated",
            })} role={this.props.role} onMouseDown={this.props.onMouseDown} aria-labelledby={this.props.ariaLabelledBy}>
                {this.props.children}
            </div>);
    }
}
