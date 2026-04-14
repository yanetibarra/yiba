import KeyboardShortcutManager from "asana/web/keyboard_shortcuts/keyboard_shortcut_manager";
import TabKeyManager from "asana/web/keyboard_shortcuts/tab_key_manager";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { DecorativeModalLayer } from "asana/web/ui/modal/modal_scaffold/decorative_modal_layer";
import PureComponent from "luna/web/framework/pure_component";
import * as Maybe from "luna/web/tsutil/maybe";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
export interface ModalLayerProps {
    className?: string;
    children?: React.ReactNode;
    onClick: React.MouseEventHandler;
    onMouseDown?: React.MouseEventHandler;
    onKeyDown: React.KeyboardEventHandler;
    onDismissFocus?: () => void;
    services: UiServiceSet;
}
export class ModalLayer extends PureComponent<ModalLayerProps, {}> {
    static readonly displayName = "ModalLayer";
    static contextType: React.Context<TabKeyManager | null> = TabKeyManager.Context;
    context!: React.ContextType<typeof TabKeyManager.Context>;
    private _activeElementBeforeMount: HTMLElement | null | undefined = this.props.services.document.activeElement() as HTMLElement | null | undefined;
    private _tabContext = new ReleasableRef();
    private _modalNode!: HTMLElement | null;
    private _keyboardShortcutManager = new KeyboardShortcutManager(this.context!, this.props.services.logger, this.props.services.errorNotification, this.props.services.experiments);
    componentDidMount(): void {
        if (this._modalNode) {
            const shouldFocusModal = !this._modalNode.contains(this.props.services.document.activeElement() as HTMLElement);
            if (shouldFocusModal) {
                this._modalNode.focus();
            }
            if (this.context) {
                this._tabContext.update(this.context.pushContext(this._modalNode));
            }
            else {
                this.props.services.errorNotification.recordWarning("ModalLayer: missing TabKeyManager. Did you forget to mount with a AppUiContext?", {
                    allowMultiple: true,
                });
            }
        }
    }
    componentWillUnmount(): void {
        const onDismissFocus = this.props.onDismissFocus;
        if (onDismissFocus) {
            this.props.services.chronometer.timeout(() => onDismissFocus(), 0);
        }
        else if (Maybe.isSome(this._activeElementBeforeMount)) {
            const elementToFocus = this._activeElementBeforeMount;
            this.props.services.chronometer.timeout(() => elementToFocus.focus({ preventScroll: true }), 0);
        }
        this._tabContext.ensureReleased();
    }
    render(): React.ReactNode {
        return React.createElement(KeyboardShortcutManager.Context.Provider, { value: this._keyboardShortcutManager }, <DecorativeModalLayer className={this.props.className} modalNodeRef={this._modalNodeRef} onClick={this._onClick} onMouseDown={this.props.onMouseDown} onKeyDown={this._onKeyDown} services={this.props.services}>
                {this.props.children}
            </DecorativeModalLayer>);
    }
    private _modalNodeRef = (n: HTMLElement | null) => {
        return (this._modalNode = n);
    };
    private _onClick = (event: React.MouseEvent) => {
        this.props.onClick(event);
        event.stopPropagation();
    };
    private _onKeyDown = (event: React.KeyboardEvent) => {
        this._keyboardShortcutManager.handleKeyDown(event);
        this.props.onKeyDown(event);
    };
}
