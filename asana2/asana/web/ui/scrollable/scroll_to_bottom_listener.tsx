import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { LunaUiEventLogValue } from "asana/web/services/logging/logging_service";
import * as ScrollToBottomHelper from "asana/web/ui/scrollable/scroll_to_bottom_helper";
import { Scrollable, type ScrollableProps } from "asana/web/ui/scrollable/scrollable";
import type { ScrollableEvent } from "asana/web/ui/scrollable/scrollable_types";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import PureComponent from "luna/web/framework/pure_component";
import * as Maybe from "luna/web/tsutil/maybe";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
export interface ScrollToBottomListenerProps {
    className?: string;
    children?: React.ReactNode;
    direction?: ScrollableProps["direction"];
    onScroll?: (event: ScrollableEvent) => void;
    onScrollToBottom: () => any;
    onCheckPosition?: (target: HTMLElement) => void;
    loggingContext?: ScrollToBottomListenerLoggingContext;
    forceScrollbar?: boolean;
    scrollableRef?: React.Ref<Scrollable>;
    services: UiServiceSet;
}
export type ScrollToBottomListenerLoggingContext = {
    location: string;
    [key: string]: LunaUiEventLogValue;
};
export class ScrollToBottomListener extends PureComponent<ScrollToBottomListenerProps, {}> {
    static readonly displayName = "ScrollToBottomListener";
    private _paginationTracking = {
        maxDistanceScrolled: 0,
        maxHeightViewed: 0,
        maxHeightLoaded: 0,
    };
    private readonly _resizeListener = new ReleasableRef();
    private _scrollable!: Scrollable;
    private _mergedRefs: React.RefCallback<Scrollable>;
    constructor(props: ScrollToBottomListenerProps) {
        super(props);
        this._mergedRefs = mergeRefs([this._onScrollableRef, props.scrollableRef]);
    }
    componentDidMount(): void {
        const target = this._scrollable.getDomNode();
        this._checkPosition(target);
        this._resizeListener.update(this.props.services.window.addEventListener("resize", this._onResize));
    }
    componentDidUpdate(prevProps: ScrollToBottomListenerProps): void {
        if (prevProps.scrollableRef !== this.props.scrollableRef) {
            this._mergedRefs = mergeRefs([this._onScrollableRef, this.props.scrollableRef]);
        }
        const target = this._scrollable.getDomNode();
        this.props.services.window.requestAnimationFrame(() => {
            this._checkPosition(target);
        });
    }
    componentWillUnmount(): void {
        this._logScrollingData();
        this._resizeListener.ensureReleased();
    }
    render(): React.ReactNode {
        return (<Scrollable data-testid="VerticalScroller" className={this.props.className} onScroll={this._onScroll} ref={this._mergedRefs} forceScrollbar={this.props.forceScrollbar ? "vertical" : null} services={this.props.services} direction={this.props.direction}>
                {this.props.children}
            </Scrollable>);
    }
    scrollable(): Scrollable {
        return this._scrollable;
    }
    checkPosition = (): void => {
        const target = this._scrollable.getDomNode();
        this._checkPosition(target);
    };
    private _onScroll = (event: ScrollableEvent) => {
        this._checkPosition(event.target as HTMLElement);
        if (this.props.onScroll) {
            this.props.onScroll(event);
        }
    };
    private _onResize = () => {
        if (Maybe.isSome(this._scrollable)) {
            const target = this._scrollable.getDomNode();
            this._checkPosition(target);
        }
        else {
            this.props.services.errorNotification.recordWarning("onResize triggered when scrollable is unmounted", {
                subscriberTaskIds: ["691996854390897"],
                allowMultiple: true,
            });
        }
    };
    private _checkPosition = (target: HTMLElement) => {
        if (!target) {
            return;
        }
        const distanceViewed = target.scrollTop + target.clientHeight;
        const distanceToBottom = target.scrollHeight - distanceViewed;
        if (target.scrollTop > this._paginationTracking.maxDistanceScrolled) {
            this._paginationTracking.maxDistanceScrolled = target.scrollTop;
        }
        if (target.scrollHeight > this._paginationTracking.maxHeightLoaded) {
            this._paginationTracking.maxHeightLoaded = target.scrollHeight;
        }
        if (distanceViewed > this._paginationTracking.maxHeightViewed) {
            this._paginationTracking.maxHeightViewed = distanceViewed;
        }
        ScrollToBottomHelper.maybeTriggerOnScrollToBottom({
            distanceToBottom,
            distanceViewed,
            onScrollToBottom: this.props.onScrollToBottom,
        });
        if (this.props.onCheckPosition) {
            this.props.onCheckPosition(target);
        }
    };
    private _onScrollableRef = (ref: Scrollable) => {
        this._scrollable = ref;
    };
    private _logScrollingData() {
        this.props.services.perfLogger.logPerfEvent("Luna2ScrollUnmountedMetrics", 0, {
            ...this.props.loggingContext,
            scrolledDistance: this._paginationTracking.maxDistanceScrolled,
            viewedSize: this._paginationTracking.maxHeightViewed,
            loadedSize: this._paginationTracking.maxHeightLoaded,
        });
    }
}
