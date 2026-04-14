import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
import ReactDOM from "react-dom";
export interface FocusableContainerFocusableChildProps {
    isFocused: boolean;
    onBlur: React.FocusEventHandler;
    onFocus: React.FocusEventHandler;
    onRef: (element: React.Component<any, any> | Element | null) => any;
}
export interface FocusableContainerFocusCallback {
    (item: React.ReactElement<{}>): void;
}
export interface FocusableContainerProps {
    child: React.ReactElement<any>;
    services: UiServiceSet;
    setFocusItem?: FocusableContainerFocusCallback;
    resetFocusItem?: FocusableContainerFocusCallback;
}
export interface FocusableContainerState {
    isFocused: boolean;
}
interface DomState {
    selection: SelectionRange;
}
interface SelectionRange {
    start: number;
    end: number;
}
export class FocusableContainer extends PureComponent<FocusableContainerProps, FocusableContainerState> {
    static readonly displayName = "FocusableContainer";
    state: FocusableContainerState = {
        isFocused: false,
    };
    private _element: Element | null = null;
    private _domState: DomState | null = null;
    render(): React.ReactNode {
        return React.cloneElement(this.props.child, {
            isFocused: this.state.isFocused,
            onFocus: this._onFocus,
            onBlur: this._onBlur,
            onRef: this._onRef,
        });
    }
    componentDidUpdate(): void {
        if (this._element !== null && this._domState !== null) {
            const input = this._element as HTMLInputElement;
            input.focus();
            if (this._domState.selection !== null) {
                input.setSelectionRange(this._domState.selection.start, this._domState.selection.end);
            }
        }
        this._domState = null;
    }
    private _setIsFocused(isFocused: boolean) {
        this.setState({
            isFocused,
        });
    }
    private _invokeCallback(callback?: FocusableContainerFocusCallback) {
        if (callback) {
            callback(this.props.child);
        }
    }
    private _onRef = (element: React.Component<any, any> | Element | null): void => {
        const prevElement = this._element;
        if (element !== null && element instanceof React.Component) {
            element = (ReactDOM.findDOMNode(element) as HTMLElement)
                .getElementsByTagName("textarea")
                .item(0)!;
        }
        this._element = element as Element;
        if (this._element === null && this.state.isFocused && prevElement !== null) {
            const input = prevElement as HTMLInputElement;
            const selection: SelectionRange | null = input.selectionStart !== undefined && input.selectionEnd !== undefined
                ? { start: input.selectionStart!, end: input.selectionEnd! }
                : null;
            this._domState = {
                selection: selection!,
            };
        }
        if (this._domState === null) {
            const isFocused = this.props.services.document.activeElement() === this._element;
            if (isFocused !== this.state.isFocused) {
                this._setIsFocused(isFocused);
            }
        }
    };
    private _onFocus = (event: React.FocusEvent): void => {
        this._setIsFocused(true);
        this._invokeCallback(this.props.setFocusItem);
    };
    private _onBlur = (event: React.FocusEvent): void => {
        this._setIsFocused(false);
        this._invokeCallback(this.props.resetFocusItem);
    };
}
