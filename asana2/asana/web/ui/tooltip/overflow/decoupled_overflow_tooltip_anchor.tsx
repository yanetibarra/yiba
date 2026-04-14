import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { InaccessibleHoverAnchor, Side } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import type * as Common from "asana/web/ui/tooltip/overflow/common";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export type DecoupledOverflowTooltipAnchorRenderChildren = (ref: DecoupledOverflowTooltipAnchorOverflowTooltipSourceRef) => React.ReactElement<{}>;
export type DecoupledOverflowTooltipAnchorOverflowTooltipSourceRef = Common.OverflowTooltipSourceRef;
export { Side };
export interface DecoupledOverflowTooltipAnchorProps {
    layer: React.ReactElement<{}>;
    renderChildren: DecoupledOverflowTooltipAnchorRenderChildren;
    overrideIsNotVisible?: boolean;
    side?: Side;
    delayShowMs?: number;
    services: UiServiceSet;
}
export interface DecoupledOverflowTooltipAnchorState {
    isTextOverflowing: boolean;
}
export class DecoupledOverflowTooltipAnchor extends PureComponent<DecoupledOverflowTooltipAnchorProps, DecoupledOverflowTooltipAnchorState> {
    static readonly displayName = "DecoupledOverflowTooltipAnchor";
    state: DecoupledOverflowTooltipAnchorState = {
        isTextOverflowing: false,
    };
    private _overflowTooltipSource: HTMLElement | null = null;
    private _resizeObserver: ResizeObserver | null = null;
    private _mutationObserver: MutationObserver | null = null;
    render(): React.ReactNode {
        const children = this.props.renderChildren(this._overflowTooltipSourceRef);
        const { overrideIsNotVisible: overrideIsNotVisibleFromProps = false } = this.props;
        const overrideIsNotVisible = this.state.isTextOverflowing
            ? overrideIsNotVisibleFromProps
            : true;
        const hoverAnchorProps = {
            layer: this.props.layer,
            side: this.props.side ?? Side.Above,
            delayShowMs: this.props.delayShowMs,
            services: this.props.services,
            children,
            overrideIsNotVisible,
        };
        return <InaccessibleHoverAnchor anchorRef={null} {...hoverAnchorProps}/>;
    }
    private _overflowTooltipSourceRef = (element: HTMLElement | null) => {
        this._overflowTooltipSource = element;
        if (element) {
            this._setUpResizeObserver(element);
            this._setUpMutationObserver(element);
            this._setTooltipVisibility();
        }
        else {
            this._cleanUpResizeObserver();
            this._cleanUpMutationObserver();
        }
    };
    private _setUpResizeObserver(element: HTMLElement): void {
        if (!hasResizeObserver()) {
            return;
        }
        this._resizeObserver = new ResizeObserver(() => {
            this._setTooltipVisibility();
        });
        this._resizeObserver.observe(element);
    }
    private _cleanUpResizeObserver(): void {
        if (this._resizeObserver) {
            this._resizeObserver.disconnect();
            this._resizeObserver = null;
        }
    }
    private _setUpMutationObserver(element: HTMLElement): void {
        if (!hasMutationObserver()) {
            return;
        }
        this._mutationObserver = new MutationObserver(() => {
            this._setTooltipVisibility();
        });
        this._mutationObserver.observe(element, {
            characterData: true,
            childList: true,
            subtree: true,
        });
    }
    private _cleanUpMutationObserver(): void {
        if (this._mutationObserver) {
            this._mutationObserver.disconnect();
            this._mutationObserver = null;
        }
    }
    private _setTooltipVisibility = () => {
        this.props.services.window.requestAnimationFrame(() => {
            if (this._overflowTooltipSource) {
                const { scrollWidth, clientWidth, scrollHeight, clientHeight } = this._overflowTooltipSource;
                this.setState({
                    isTextOverflowing: scrollWidth - clientWidth > 1 || scrollHeight - clientHeight > 1,
                });
            }
        });
    };
}
function hasMutationObserver(): boolean {
    try {
        MutationObserver;
    }
    catch {
        return false;
    }
    return true;
}
function hasResizeObserver(): boolean {
    try {
        ResizeObserver;
    }
    catch {
        return false;
    }
    return true;
}
