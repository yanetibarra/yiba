import { type SimpleTextareaProps, SimpleTextarea, } from "asana/web/ui/forms/text_input/simple_textarea";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface AutogrowTextareaProps extends SimpleTextareaProps {
    className?: string;
    inputClassName?: string;
    oneLine?: boolean;
    onChange: React.FormEventHandler;
    onRef?: (element: React.Component<any, any> | Element) => any;
}
export class AutogrowTextarea extends PureComponent<AutogrowTextareaProps, {}> {
    static readonly displayName = "AutogrowTextarea";
    private _inputNode!: HTMLElement;
    blur(): void {
        this._inputNode.blur();
    }
    render(): React.ReactNode {
        const { className, inputClassName, oneLine, onRef, ...textareaProps } = this.props;
        const shadowValue = (this.props.value === "" ? this.props.placeholder : this.props.value) + "\u200b";
        return (<div className={withHighlightSol(cx({
                "AutogrowTextarea-container--oneLine": !!oneLine,
            }, "AutogrowTextarea-container", className))}>
                <div className={cx("AutogrowTextarea-shadow")} aria-hidden>
                    {shadowValue}
                </div>
                <SimpleTextarea ref={this._textAreaRef} className={cx("AutogrowTextarea-input", inputClassName)} rows={oneLine ? 1 : undefined} wrap={oneLine ? "off" : undefined} {...textareaProps}/>
            </div>);
    }
    private _textAreaRef = (inputNode: HTMLTextAreaElement) => {
        this._inputNode = inputNode;
        if (this.props.onRef) {
            this.props.onRef(inputNode);
        }
    };
}
