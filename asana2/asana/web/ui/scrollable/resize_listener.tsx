import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import PureComponent from "luna/web/framework/pure_component";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
export const SCROLL_OVERFLOW = 99999;
export interface ResizeListenerProps {
    onResize?: (width: number, height: number) => void;
    services: UiServiceSet;
    "data-testid"?: string;
}
export class ResizeListener extends PureComponent<ResizeListenerProps, {}> {
    static readonly displayName = "ResizeListener";
    private _resizing = false;
    private _prevWidth!: number;
    private _prevHeight!: number;
    private _nextWidth!: number;
    private _nextHeight!: number;
    private _container: HTMLDivElement | null = null;
    private _expand: HTMLDivElement | null = null;
    private _shrink: HTMLDivElement | null = null;
    private readonly _onResizeHandle = new ReleasableRef();
    componentDidMount(): void {
        this._recomputeSize();
    }
    componentWillUnmount(): void {
        this._onResizeHandle.ensureReleased();
    }
    render(): React.ReactNode {
        return (<div className="ResizeListener" ref={this._onContainerRef} data-testid={this.props["data-testid"]}>
                <div className="ResizeListener-expand" data-testid="ResizeListener-expand" onScroll={this._recomputeSize} ref={this._onExpandRef}>
                    <div className="ResizeListener-expandChild"/>
                </div>
                <div className="ResizeListener-shrink" onScroll={this._recomputeSize} ref={this._onShrinkRef}>
                    <div className="ResizeListener-shrinkChild"/>
                </div>
            </div>);
    }
    resetScrolls = (): void => {
        this._resetExpand();
        this._resetShrink();
    };
    private _recomputeSize = () => {
        if (this._container) {
            this._nextWidth = this._container.offsetWidth;
            this._nextHeight = this._container.offsetHeight;
            const sizeChanged = this._nextWidth !== this._prevWidth || this._nextHeight !== this._prevHeight;
            if (sizeChanged && !this._resizing) {
                this._resizing = true;
                this._onResizeHandle.update(this.props.services.window.requestAnimationFrame(this._onResize));
            }
            this._resetExpand();
            this._resetShrink();
        }
    };
    private _onResize = () => {
        this._resizing = false;
        this._prevWidth = this._nextWidth;
        this._prevHeight = this._nextHeight;
        if (this.props.onResize) {
            this.props.onResize(this._prevWidth, this._prevHeight);
        }
    };
    private _onContainerRef = (ref: HTMLDivElement | null) => {
        this._container = ref;
    };
    private _onExpandRef = (ref: HTMLDivElement | null) => {
        this._expand = ref;
        this.props.services.window.requestAnimationFrame(this._resetExpand);
    };
    private _onShrinkRef = (ref: HTMLDivElement | null) => {
        this._shrink = ref;
        this.props.services.window.requestAnimationFrame(this._resetShrink);
    };
    private _resetExpand = () => {
        if (this._expand) {
            this._expand.scrollLeft = SCROLL_OVERFLOW;
            this._expand.scrollTop = SCROLL_OVERFLOW;
        }
    };
    private _resetShrink = () => {
        if (this._shrink) {
            this._shrink.scrollLeft = SCROLL_OVERFLOW;
            this._shrink.scrollTop = SCROLL_OVERFLOW;
        }
    };
}
