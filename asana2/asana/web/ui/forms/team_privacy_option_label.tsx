import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface TeamPrivacyOptionLabelProps {
    icon: React.ReactNode;
    labelContents: React.ReactNode;
    isDisabled?: boolean;
}
export class TeamPrivacyOptionLabel extends PureComponent<TeamPrivacyOptionLabelProps, {}> {
    static readonly displayName = "TeamPrivacyOptionLabel";
    render(): React.ReactNode {
        return (<div className="TeamPrivacyOptionLabel">
                <span className={withHighlightSol(cx({
                "TeamPrivacyOptionLabel-icon": true,
                "TeamPrivacyOptionLabel-icon--disabled": !!this.props.isDisabled,
            }))}>
                    {this.props.icon}
                </span>
                {this.props.labelContents}
            </div>);
    }
}
