import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ResizeListener } from "asana/web/ui/scrollable/resize_listener";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
const TRANSITION_DURATION_MS = 200;
export interface ResizeAnimatorProps {
    className?: string;
    dimension: "width" | "height";
    initialSize?: number;
    duration?: number;
    children?: React.ReactNode;
    services: UiServiceSet;
}
export interface ResizeAnimatorState {
    size?: number;
}
export class ResizeAnimator extends PureComponent<ResizeAnimatorProps, ResizeAnimatorState> {
    static readonly displayName = "ResizeAnimator";
    state: ResizeAnimatorState = {
        size: this.props.initialSize,
    };
    private _resizeListenerRef = React.createRef<ResizeListener>();
    render(): React.ReactNode {
        const duration = this.props.duration ?? TRANSITION_DURATION_MS;
        return (<div className={this.props.className} style={{
                transition: `${this.props.dimension} ${duration}ms`,
                overflow: `hidden`,
                [this.props.dimension]: this.state.size,
            }}>
                <div style={{ position: "relative" }}>
                    {" "}
                    
                    <ResizeListener ref={this._resizeListenerRef} onResize={this._onResize} services={this.props.services}/>
                    {this.props.children}
                </div>
            </div>);
    }
    reset = (): void => {
        this._resizeListenerRef.current?.resetScrolls();
    };
    private _onResize = (newWidth: number, newHeight: number) => {
        this.setState({
            size: this.props.dimension === "width" ? newWidth : newHeight,
        });
    };
}
