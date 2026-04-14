import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { TextInputBase } from "asana/web/ui/forms/text_input/text_input_base";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ReadOnlyTextboxWithActionButtonsProps {
    className?: string;
    text: string;
    actionButtons?: Iterable<React.ReactNode> | React.ReactNode;
    services: UiServiceSet;
    isDisabled?: boolean;
    ariaLabel?: string;
}
export const ReadOnlyTextboxWithActionButtons: React.FC<ReadOnlyTextboxWithActionButtonsProps> = ({ className, text, actionButtons, isDisabled, ariaLabel, services, }) => {
    return (<div className={cx("ReadOnlyTextboxWithActionButtons", className)}>
            <TextInputBase aria-label={ariaLabel} aria-disabled={isDisabled} className="ReadOnlyTextboxWithActionButtons-input" readOnly value={text} onClick={e => e.currentTarget.select()} services={services}/>
            {actionButtons ? (<div className="ReadOnlyTextboxWithActionButtons-buttonsContainer">
                    {actionButtons}
                </div>) : null}
        </div>);
};
ReadOnlyTextboxWithActionButtons.displayName = "ReadOnlyTextboxWithActionButtons";
