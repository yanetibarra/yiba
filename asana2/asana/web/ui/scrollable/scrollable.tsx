import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { PresentationAria } from "asana/web/ui/a11y/presentation_aria";
import type { Direction, HorizontalScrollDirection, ScrollableEvent, ScrollableEventHandler, VerticalScrollDirection, } from "asana/web/ui/scrollable/scrollable_types";
import cx from "asana/web/ui/util/class_names";
import { rafThrottle } from "asana/web/util/throttle_debounce/throttle_debounce";
import PureComponent from "luna/web/framework/pure_component";
import type Releasable from "luna/web/tsutil/releasable";
import ReleasableImpl from "luna/web/tsutil/releasable_impl";
import React from "react";
export type ScrollGutter = "auto" | "stable";
export interface ScrollableProps {
    className?: string;
    children?: React.ReactNode;
    "data-testid"?: string;
    direction?: Direction;
    onMouseDown?: React.MouseEventHandler;
    onMouseMove?: React.MouseEventHandler;
    onScroll?: ScrollableEventHandler;
    forceScrollbar?: Direction | null;
    disableCompositingLayer?: boolean;
    scrollGutter?: ScrollGutter;
    services: UiServiceSet;
}
interface ScrollableContextType {
    scrollParent: Scrollable | null;
}
export const ScrollableContext: React.Context<ScrollableContextType> = React.createContext<ScrollableContextType>({ scrollParent: null });
ScrollableContext.displayName = "ScrollableContext";
interface ScrollableEventHandlerWithScrollPositioning {
    handler: ScrollableEventHandler;
    lastScrollTop: number;
    lastScrollLeft: number;
}
export class Scrollable extends PureComponent<ScrollableProps, {}> {
    static readonly displayName = "Scrollable";
    static contextType: typeof ScrollableContext = ScrollableContext;
    context!: React.ContextType<typeof ScrollableContext>;
    private _scrollableContextValue: React.ContextType<typeof ScrollableContext> = {
        scrollParent: this,
    };
    private _scrollListeners: Record<string, ScrollableEventHandlerWithScrollPositioning> = {};
    private _listenerCount = 0;
    private _previousScrollTop = 0;
    private _previousScrollLeft = 0;
    private _scrollableRef = React.createRef<HTMLDivElement>();
    private _throttledInvokeScrollListeners = rafThrottle((event: ScrollableEvent) => {
        const node = event.target as HTMLElement;
        this.props.services.logger.runCustomAction(this, () => {
            if (this.props.onScroll) {
                this.props.onScroll(event);
            }
        });
        Object.keys(this._scrollListeners).forEach(key => {
            if (this._scrollListeners[key]!.lastScrollTop !== node.scrollTop ||
                this._scrollListeners[key]!.lastScrollLeft !== node.scrollLeft) {
                this._scrollListeners[key]!.lastScrollTop = -1;
                this._scrollListeners[key]!.lastScrollLeft = -1;
                const scrollListener = this._scrollListeners[key]!.handler;
                if (typeof scrollListener === "function") {
                    this.props.services.logger.runCustomAction(this, () => {
                        this._scrollListeners[key]!.handler(event);
                    });
                }
            }
        });
    }, this.props.services);
    addScrollListener(listener: React.UIEventHandler): Releasable {
        const listenerId = this._listenerCount++;
        const node = this._scrollableRef.current;
        this._scrollListeners[listenerId] = {
            handler: listener,
            lastScrollTop: node ? node.scrollTop : -1,
            lastScrollLeft: node ? node.scrollLeft : -1,
        };
        let parentReleasable: Releasable;
        if (this.context && this.context.scrollParent) {
            parentReleasable = this.context.scrollParent.addScrollListener(listener);
        }
        return new ReleasableImpl(() => {
            delete this._scrollListeners[listenerId];
            if (parentReleasable) {
                parentReleasable.release();
            }
        });
    }
    scrollHeight(): number {
        return this.getDomNode().scrollHeight;
    }
    scrollTop(): number {
        return this.getDomNode().scrollTop;
    }
    scrollBottom(): number {
        const node = this.getDomNode();
        return node.scrollHeight - node.clientHeight - node.scrollTop;
    }
    scrollLeft(): number {
        return this.getDomNode().scrollLeft;
    }
    scrollRight(): number {
        const node = this.getDomNode();
        return node.scrollWidth - node.clientWidth - node.scrollLeft;
    }
    setScrollTop(scrollTop: number): void {
        const node = this.getDomNode();
        node.scrollTop = scrollTop;
    }
    setScrollBottom(scrollBottom: number): void {
        const node = this.getDomNode();
        node.scrollTop = node.scrollHeight - node.clientHeight - scrollBottom;
    }
    setScrollLeft(scrollLeft: number): void {
        const node = this.getDomNode();
        node.scrollLeft = scrollLeft;
    }
    setScrollRight(scrollRight: number): void {
        const node = this.getDomNode();
        node.scrollLeft = node.scrollWidth - node.clientWidth - scrollRight;
    }
    getBoundingClientRect(): DOMRect {
        return this.getDomNode().getBoundingClientRect();
    }
    getDomNode(): HTMLElement {
        if (!this._scrollableRef.current) {
            throw new Error("Scrollable: getDomNode called before component is mounted");
        }
        return this._scrollableRef.current;
    }
    getScrollableContainerRef(): React.RefObject<HTMLDivElement> {
        return this._scrollableRef;
    }
    incrementScrollLeft(amount: number): number {
        const element = this.getDomNode();
        element.scrollLeft += amount;
        return element.scrollLeft;
    }
    incrementScrollTop(amount: number): number {
        const element = this.getDomNode();
        element.scrollTop += amount;
        return element.scrollTop;
    }
    smoothScroll(scrollTop: number): void {
        const element = this.getDomNode();
        if (typeof element.scroll === "function") {
            element.scroll({
                top: scrollTop,
                behavior: "smooth",
            });
        }
        else {
            this.setScrollTop(scrollTop);
        }
    }
    smoothScrollTop(scrollTop: number): void {
        const element = this.getDomNode();
        if (typeof element.scroll === "function") {
            element.scroll({
                top: scrollTop,
                behavior: "smooth",
            });
        }
        else {
            this.setScrollTop(scrollTop);
        }
    }
    smoothScrollBottom(scrollBottom: number): void {
        const element = this.getDomNode();
        const scrollTop = element.scrollHeight - element.clientHeight - scrollBottom;
        if (typeof element.scroll === "function") {
            element.scroll({
                top: scrollTop,
                behavior: "smooth",
            });
        }
        else {
            this.setScrollBottom(scrollBottom);
        }
    }
    smoothScrollLeft(scrollLeft: number): void {
        const element = this.getDomNode();
        if (typeof element.scroll === "function") {
            element.scroll({
                left: scrollLeft,
                behavior: "smooth",
            });
        }
        else {
            this.setScrollLeft(scrollLeft);
        }
    }
    smoothScrollRight(scrollRight: number): void {
        const element = this.getDomNode();
        const scrollLeft = element.scrollWidth - element.clientWidth - scrollRight;
        if (typeof element.scroll === "function") {
            element.scroll({
                left: scrollLeft,
                behavior: "smooth",
            });
        }
        else {
            this.setScrollRight(scrollRight);
        }
    }
    UNSAFE_componentWillMount(): void {
        if (this.context.scrollParent) {
            if (!(this.context.scrollParent instanceof Scrollable)) {
                throw new Error("Scrollable: Unexpected type for context.scrollParent");
            }
        }
    }
    componentWillUnmount(): void {
        this._throttledInvokeScrollListeners.release();
    }
    render(): React.ReactNode {
        return (<ScrollableContext.Provider value={this._scrollableContextValue}>
                <PresentationAria className={cx({
                [`Scrollable--${this.props.forceScrollbar}ForceScrollbar`]: !!this.props.forceScrollbar,
                [`Scrollable--${this.props.scrollGutter}ScrollbarGutter`]: !!this.props.scrollGutter,
                "Scrollable--withCompositingLayer": !this.props.disableCompositingLayer,
            }, "Scrollable", `Scrollable--${this.props.direction ?? "vertical"}`, this.props.className)} data-testid={this.props["data-testid"]} ref={this._scrollableRef} tabIndex={-1} onMouseDown={this.props.onMouseDown} onMouseMove={this.props.onMouseMove} onScroll={this._onScroll}>
                    {this.props.children}
                </PresentationAria>
            </ScrollableContext.Provider>);
    }
    private _onScroll = (event: React.UIEvent<HTMLDivElement>) => {
        const { direction = "vertical" } = this.props;
        const target = this.getDomNode();
        if (event.target !== target) {
            return;
        }
        if (this._previousScrollTop === target.scrollTop &&
            this._previousScrollLeft === target.scrollLeft) {
            return;
        }
        if (this._previousScrollTop === target.scrollTop && direction === "vertical") {
            return;
        }
        if (this._previousScrollLeft === target.scrollLeft && direction === "horizontal") {
            return;
        }
        let verticalDirection: VerticalScrollDirection | null | undefined;
        if (target.scrollTop > this._previousScrollTop) {
            verticalDirection = "down";
        }
        else if (target.scrollTop < this._previousScrollTop) {
            verticalDirection = "up";
        }
        else {
            verticalDirection = null;
        }
        let horizontalDirection: HorizontalScrollDirection | null | undefined;
        if (target.scrollLeft > this._previousScrollLeft) {
            horizontalDirection = "right";
        }
        else if (target.scrollLeft < this._previousScrollLeft) {
            horizontalDirection = "left";
        }
        else {
            horizontalDirection = null;
        }
        this._previousScrollTop = target.scrollTop;
        this._previousScrollLeft = target.scrollLeft;
        this._throttledInvokeScrollListeners.invoke({
            ...event,
            verticalDirection,
            horizontalDirection,
        });
    };
}
