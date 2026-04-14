import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ResizeListener } from "asana/web/ui/scrollable/resize_listener";
import { ScrollToBottomListener } from "asana/web/ui/scrollable/scroll_to_bottom_listener";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
import ReactDOM from "react-dom";
export interface FixedContentWidthScrollToBottomListenerProps {
    className?: string;
    onScroll?: (scrollTop: number) => void;
    onScrollToBottom: () => void;
    children: React.ReactNode;
    services: UiServiceSet;
}
export interface FixedContentWidthScrollToBottomListenerState {
    scrollbarWidth: number;
}
export class FixedContentWidthScrollToBottomListener extends PureComponent<FixedContentWidthScrollToBottomListenerProps, {}> {
    static readonly displayName = "FixedContentWidthScrollToBottomListener";
    state: FixedContentWidthScrollToBottomListenerState = {
        scrollbarWidth: 0,
    };
    private _verticalScroller = React.createRef<ScrollToBottomListener>();
    render(): React.ReactNode {
        return (<ScrollToBottomListener className={this.props.className} onScroll={e => this.props.onScroll?.(e.currentTarget.scrollTop)} onScrollToBottom={this.props.onScrollToBottom} ref={this._verticalScroller} services={this.props.services}>
                <div className="FixedContentWidthScrollToBottomListener-children" style={{ marginRight: `-${this.state.scrollbarWidth}px` }}>
                    {this.props.children}
                    <ResizeListener onResize={this._onResize} services={this.props.services}/>
                </div>
            </ScrollToBottomListener>);
    }
    private _onResize = () => {
        this._updateScrollbarWidth();
    };
    private _updateScrollbarWidth = () => {
        if (this._verticalScroller.current) {
            const scrollableNode = ReactDOM.findDOMNode(this._verticalScroller.current) as HTMLElement;
            const isScrollableY = scrollableNode.scrollHeight > scrollableNode.clientHeight;
            const scrollable = this._verticalScroller.current?.scrollable().getDomNode();
            const scrollbarWidth = isScrollableY
                ? scrollable.offsetWidth - scrollable.clientWidth
                : 0;
            this.setState({ scrollbarWidth });
        }
    };
}
