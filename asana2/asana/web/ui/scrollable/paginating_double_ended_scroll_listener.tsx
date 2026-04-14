import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { LunaUiEventLogValue } from "asana/web/services/logging/logging_service";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import PureComponent from "luna/web/framework/pure_component";
import type Releasable from "luna/web/tsutil/releasable";
import React from "react";
import ReactDOM from "react-dom";
const DEFAULT_SCROLL_THRESHOLD = 400;
export interface PaginatingDoubleEndedScrollListenerProps {
    className?: string;
    children?: React.ReactNode;
    onScroll?: (scrollTop: number, clientHeight: number) => void;
    onScrollToBottom: (incrementScrollTopAndCheckPosition?: (offset: number) => void) => void;
    onScrollToTopAndPaginate: (incrementScrollTopAndCheckPosition?: (offset: number) => void) => void;
    scrollThreshold?: number;
    services: UiServiceSet;
}
export type PaginatingDoubleEndedScrollListenerLoggingContext = {
    location: string;
    [key: string]: LunaUiEventLogValue;
};
export class PaginatingDoubleEndedScrollListener extends PureComponent<PaginatingDoubleEndedScrollListenerProps, {}> {
    static readonly displayName = "PaginatingDoubleEndedScrollListener";
    private _resizeListener: Releasable | null = null;
    private _scrollable!: Scrollable;
    componentDidMount(): void {
        const target = ReactDOM.findDOMNode(this) as HTMLElement;
        this._checkPosition(target);
        this._resizeListener = this.props.services.window.addEventListener("resize", this._onResize);
    }
    componentWillUnmount(): void {
        if (this._resizeListener !== null) {
            this._resizeListener.release();
            this._resizeListener = null;
        }
    }
    componentDidUpdate(): void { }
    render(): React.ReactNode {
        return (<Scrollable className={this.props.className} onScroll={this._onScroll} ref={this._onScrollableRef} services={this.props.services}>
                {this.props.children}
            </Scrollable>);
    }
    scrollable(): Scrollable {
        return this._scrollable;
    }
    checkPosition = (): void => {
        const target = ReactDOM.findDOMNode(this) as HTMLElement;
        this._checkPosition(target);
    };
    private _onScroll = (event: React.UIEvent) => {
        const target = event.target as HTMLElement;
        this._checkPosition(target);
        if (this.props.onScroll) {
            this.props.onScroll(target.scrollTop, target.clientHeight);
        }
    };
    private _onResize = () => {
        const target = ReactDOM.findDOMNode(this) as HTMLElement;
        this._checkPosition(target);
    };
    private _checkPosition = (target: HTMLElement, reentryCount = { top: 0, bottom: 0 }) => {
        if (!target) {
            return;
        }
        const currentScrollTop = target.scrollTop;
        const distanceViewed = currentScrollTop + target.clientHeight;
        const distanceToBottom = target.scrollHeight - distanceViewed;
        const { scrollThreshold = DEFAULT_SCROLL_THRESHOLD } = this.props;
        if (distanceToBottom <= scrollThreshold && reentryCount.bottom === 0) {
            if (this.props.onScrollToBottom) {
                this.props.onScrollToBottom(offset => {
                    target.scrollTop =
                        target.scrollHeight - target.clientHeight - distanceToBottom + offset;
                    this._checkPosition(target, {
                        ...reentryCount,
                        bottom: reentryCount.bottom + 1,
                    });
                });
            }
        }
        else if (currentScrollTop <= scrollThreshold && reentryCount.top === 0) {
            if (this.props.onScrollToTopAndPaginate) {
                this.props.onScrollToTopAndPaginate(offset => {
                    target.scrollTop = currentScrollTop + offset;
                    this._checkPosition(target, {
                        ...reentryCount,
                        top: reentryCount.top + 1,
                    });
                });
            }
        }
    };
    private _onScrollableRef = (ref: Scrollable) => {
        this._scrollable = ref;
    };
}
