import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import PureComponent from "luna/web/framework/pure_component";
import * as Maybe from "luna/web/tsutil/maybe";
import type Releasable from "luna/web/tsutil/releasable";
import type * as React from "react";
export interface MouseHeldListenerProps {
    renderChildren: (onMouseDown: React.MouseEventHandler, mouseIsHeldDown: boolean) => React.ReactNode;
    allowMouseDown?: ((e: React.MouseEvent) => boolean) | null;
    onMouseDown?: React.MouseEventHandler | null;
    onMouseUp?: ((e: MouseEvent) => void) | null;
    onMouseMove?: ((e: MouseEvent) => void) | null;
    services: UiServiceSet;
}
export interface MouseHeldListenerState {
    mouseIsHeldDown: boolean;
}
export class MouseHeldListener extends PureComponent<MouseHeldListenerProps, {}> {
    static readonly displayName = "MouseHeldListener";
    static defaultProp: Partial<MouseHeldListenerProps> = {
        allowMouseDown: null,
        onMouseDown: null,
        onMouseUp: null,
        onMouseMove: null,
    };
    state: MouseHeldListenerState = {
        mouseIsHeldDown: false,
    };
    private _mouseEventHandlers: Releasable[] = [];
    render(): React.ReactNode {
        return this.props.renderChildren(this._onMouseDown, this.state.mouseIsHeldDown);
    }
    componentWillUnmount(): void {
        this._removeMouseEventListeners();
    }
    _onMouseMove = (event: MouseEvent): void => {
        if (this.state.mouseIsHeldDown && Maybe.isSome(this.props.onMouseMove)) {
            this.props.onMouseMove(event);
        }
    };
    _onMouseUp = (event: MouseEvent): void => {
        Maybe.map(this.props.onMouseUp, onMouseUp => onMouseUp(event));
        this.setState({ mouseIsHeldDown: false });
        this._removeMouseEventListeners();
    };
    private _onMouseDown: React.MouseEventHandler = event => {
        if (event.button !== 0 || !this._allowMouseDown(event)) {
            return;
        }
        this.setState({ mouseIsHeldDown: true });
        this._mouseEventHandlers = [
            this.props.services.document.addEventListener("mousemove", this._onMouseMove, true),
            this.props.services.document.addEventListener("mouseup", this._onMouseUp, true),
        ];
        if (Maybe.isSome(this.props.onMouseDown)) {
            this.props.onMouseDown(event);
        }
    };
    private _allowMouseDown = (event: React.MouseEvent) => !this.props.allowMouseDown || this.props.allowMouseDown(event);
    private _removeMouseEventListeners = () => {
        this._mouseEventHandlers.forEach(handler => {
            handler.release();
        });
        this._mouseEventHandlers = [];
    };
}
