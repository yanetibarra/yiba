import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { TimeoutOnClick } from "asana/web/ui/util/timeout_on_click";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface TextboxWithButtonAndTimeoutProps {
    className?: string;
    children: React.ReactNode;
    alternateChildren: React.ReactNode;
    displayElement: React.ReactNode;
    onButtonClick: (event: React.MouseEvent) => void;
    onTextboxClick?: () => void;
    isButtonDisabled?: boolean;
    services: UiServiceSet;
}
export class TextboxWithButtonAndTimeout extends PureComponent<TextboxWithButtonAndTimeoutProps, {}> {
    static readonly displayName = "TextboxWithButtonAndTimeout";
    render(): React.ReactNode {
        return (<TimeoutOnClick render={({ wasRecentlyClicked, setRecentlyClicked }) => (<div className={withHighlightSol(cx("TextboxWithButtonAndTimeout", this.props.className), { type: "deprecated" })} onClick={() => {
                    if (this.props.onTextboxClick) {
                        this.props.onTextboxClick();
                        setRecentlyClicked();
                    }
                }}>
                        {this.props.displayElement}
                        <SecondaryButton className="TextboxWithButtonAndTimeout-copyButton" onClick={(event: React.MouseEvent) => {
                    this.props.onButtonClick(event);
                    setRecentlyClicked();
                }} isDisabled={wasRecentlyClicked || this.props.isButtonDisabled} size="medium" services={this.props.services}>
                            {!wasRecentlyClicked
                    ? this.props.children
                    : this.props.alternateChildren}
                        </SecondaryButton>
                    </div>)} services={this.props.services}/>);
    }
}
