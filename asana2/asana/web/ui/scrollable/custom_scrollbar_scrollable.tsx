import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { PresentationAria } from "asana/web/ui/a11y/presentation_aria";
import { ResizeListener } from "asana/web/ui/scrollable/resize_listener";
import { ScrollToBottomListener } from "asana/web/ui/scrollable/scroll_to_bottom_listener";
import type { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { AsanaMutationObserver } from "asana/web/ui/util/asana_mutation_observer";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import type Releasable from "luna/web/tsutil/releasable";
import React from "react";
export interface CustomScrollbarScrollableProps {
    className?: string;
    contentsScrollingDivClass?: string;
    pushScroll?: React.ReactElement<any>;
    scrollToBottomClassName?: string;
    onScrollToBottom?: () => any;
    children?: React.ReactNode;
    services: UiServiceSet;
}
export class CustomScrollbarScrollable extends PureComponent<CustomScrollbarScrollableProps, {}> {
    static readonly displayName = "CustomScrollbarScrollable";
    private _scrollToBottomListener!: ScrollToBottomListener;
    private _scrollableRef = React.createRef<Scrollable>();
    private _container!: HTMLDivElement;
    private _content = React.createRef<HTMLDivElement>();
    private _track!: HTMLDivElement;
    private _thumb!: HTMLDivElement;
    private _handlers: Releasable[] = [];
    private _offset!: number;
    render(): React.ReactNode {
        const scrollToBottomListener = (<ScrollToBottomListener className={cx("CustomScrollbarScrollable-scrollable", this.props.scrollToBottomClassName)} onScroll={this._updateScrollbar} onScrollToBottom={this.props.onScrollToBottom!} services={this.props.services} ref={this._onScrollToBottomListenerRef} scrollableRef={this._scrollableRef}>
                <ResizeListener onResize={this._updateScrollbar} services={this.props.services}/>
                <AsanaMutationObserver targetElement={this._content.current} callback={this._updateScrollbar} options={{
                attributes: true,
                attributeFilter: ["class"],
                subtree: true,
            }}/>
                <div className="CustomScrollbarScrollable-content" ref={this._content}>
                    {this.props.children}
                </div>
            </ScrollToBottomListener>);
        let containerChild: React.ReactElement<{}>;
        if (this.props.pushScroll) {
            containerChild = React.cloneElement(this.props.pushScroll, {
                children: scrollToBottomListener,
                scrollableRef: this._scrollableRef,
            });
        }
        else {
            containerChild = scrollToBottomListener;
        }
        return (<div className={cx("CustomScrollbarScrollable", this.props.className)} ref={this._onContainerRef}>
                {containerChild}
                <div className="CustomScrollbarScrollable-track" ref={this._onTrackRef}>
                    <PresentationAria className="CustomScrollbarScrollable-thumb" onMouseDown={this._onThumbMouseDown} ref={this._onThumbRef}/>
                </div>
            </div>);
    }
    private _onThumbMouseDown = (event: React.MouseEvent) => {
        const target = event.target as Element;
        const targetPosition = target.getBoundingClientRect();
        this._offset = event.pageY - targetPosition.top;
        this._handlers = [
            this.props.services.document.addEventListener("mousemove", this._onThumbMouseMove, true),
            this.props.services.document.addEventListener("mouseup", this._onThumbMouseUp, true),
        ];
        event.stopPropagation();
        event.preventDefault();
    };
    private _onThumbMouseMove = (event: MouseEvent) => {
        const contentsRect = this._getContentsVerticalBoundsIncludingMargins();
        if (contentsRect.height === 0) {
            return;
        }
        const scrollableRect = this._scrollable().getBoundingClientRect();
        const thumbRect = this._thumb.getBoundingClientRect();
        let thumbTop = event.pageY - scrollableRect.top - this._offset;
        thumbTop = Math.max(0, thumbTop);
        thumbTop = Math.min(scrollableRect.height - thumbRect.height, thumbTop);
        const newScrollTop = contentsRect.height * (thumbTop / scrollableRect.height);
        this.props.services.window.requestAnimationFrame(() => {
            this._scrollable().setScrollTop(newScrollTop);
        });
        event.stopPropagation();
        event.preventDefault();
    };
    private _onThumbMouseUp = () => {
        this._handlers.forEach(handler => handler.release());
    };
    private _getContentsVerticalBoundsIncludingMargins() {
        if (this.props.contentsScrollingDivClass === undefined) {
            return this._getVerticalBoundsIncludingMargins(this._content.current);
        }
        else {
            const content = this._content.current
                ? this._content.current.getElementsByClassName(this.props.contentsScrollingDivClass)[0]
                : this._content.current;
            return this._getVerticalBoundsIncludingMargins(content);
        }
    }
    private _getVerticalBoundsIncludingMargins(elem: Element | null) {
        if (!elem) {
            this.props.services.errorNotification.recordWarning("CustomScrollbarScrollable: missing HTML element, " +
                "which may indicate a bug if it happens a lot -- breaks sidebar scrolling", {
                allowMultiple: false,
            });
            return { bottom: 0, top: 0, height: 0 };
        }
        const boundingClientRect = elem.getBoundingClientRect();
        let top = boundingClientRect.top;
        let bottom = boundingClientRect.bottom;
        let child: Node;
        for (child = elem; child instanceof Element; child = child.firstChild!) {
            const computedStyle = this.props.services.window.getComputedStyle(child);
            if (computedStyle) {
                const marginTop = parseInt(computedStyle.marginTop, 10);
                if (child.getBoundingClientRect().height !== 0 || marginTop !== 0) {
                    top = Math.min(top, child.getBoundingClientRect().top - marginTop);
                }
            }
        }
        for (child = elem; child instanceof Element; child = child.lastChild!) {
            const computedStyle = this.props.services.window.getComputedStyle(child);
            if (computedStyle) {
                const marginBottom = parseInt(computedStyle.marginBottom, 10);
                if (child.getBoundingClientRect().height !== 0 || marginBottom !== 0) {
                    bottom = Math.max(bottom, child.getBoundingClientRect().bottom + marginBottom);
                }
            }
        }
        return {
            bottom,
            top,
            height: bottom - top,
        };
    }
    private _updateScrollbar = () => {
        const contentsRect = this._getContentsVerticalBoundsIncludingMargins();
        const scrollableRect = this._scrollable().getBoundingClientRect();
        if (contentsRect.height <= scrollableRect.height) {
            this._track.style.display = "none";
        }
        else {
            this._track.style.display = "block";
            this._thumb.style.height =
                (scrollableRect.height * scrollableRect.height) / contentsRect.height + "px";
            this._thumb.style.transform =
                "translateY(" +
                    (scrollableRect.height * (scrollableRect.top - contentsRect.top)) /
                        contentsRect.height +
                    "px)";
        }
    };
    private _scrollable() {
        return this._scrollToBottomListener.scrollable();
    }
    private _onScrollToBottomListenerRef = (ref: ScrollToBottomListener) => {
        this._scrollToBottomListener = ref;
    };
    private _onContainerRef = (ref: HTMLDivElement) => {
        this._container = ref;
    };
    private _onTrackRef = (ref: HTMLDivElement) => {
        this._track = ref;
    };
    private _onThumbRef = (ref: HTMLDivElement) => {
        this._thumb = ref;
    };
}
