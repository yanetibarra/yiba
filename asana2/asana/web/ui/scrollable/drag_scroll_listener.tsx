import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { MouseHeldListener } from "asana/web/ui/events/mouse_held_listener";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import type { Direction, ScrollableEventHandler } from "asana/web/ui/scrollable/scrollable_types";
import cx from "asana/web/ui/util/class_names";
import { findFirstAncestorInSubtree } from "asana/web/util/dom_helpers/dom_helpers";
import { metaOrCtrl } from "asana/web/util/event_helpers/index";
import { Set } from "immutable";
import PureComponent from "luna/web/framework/pure_component";
import * as Maybe from "luna/web/tsutil/maybe";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
export interface DragScrollListenerProps {
    className?: string;
    direction: Direction;
    useModifierKey?: boolean;
    onScroll?: ScrollableEventHandler;
    onStartDragging?: () => void;
    onEndDragging?: () => void;
    children?: React.ReactNode;
    services: UiServiceSet;
    scrollableRef?: React.MutableRefObject<Scrollable | null>;
}
export interface DragScrollListenerState {
    isCmdPressed: boolean;
}
export class DragScrollListener extends PureComponent<DragScrollListenerProps, DragScrollListenerState> {
    static readonly displayName = "DragScrollListener";
    state: DragScrollListenerState = {
        isCmdPressed: false,
    };
    private readonly _keyDownListener = new ReleasableRef();
    private readonly _keyUpListener = new ReleasableRef();
    private _lastCoord: {
        x: number;
        y: number;
    } | null = null;
    private _scrollable!: Scrollable;
    private _isDragging = false;
    setScrollTop(scrollTop: number): void {
        this._scrollable.setScrollTop(scrollTop);
    }
    setScrollLeft(scrollLeft: number): void {
        this._scrollable.setScrollLeft(scrollLeft);
    }
    setScrollRight(scrollRight: number): void {
        this._scrollable.setScrollRight(scrollRight);
    }
    smoothScrollLeft(scrollLeft: number): void {
        this._scrollable.smoothScrollLeft(scrollLeft);
    }
    incrementScrollLeft(amount: number): number {
        return this._scrollable.incrementScrollLeft(amount);
    }
    incrementScrollTop(amount: number): number {
        return this._scrollable.incrementScrollTop(amount);
    }
    componentDidMount(): void {
        this._keyDownListener.update(this.props.services.document.addEventListener("keydown", this._onKeyDown));
    }
    componentWillUnmount(): void {
        this._keyDownListener.ensureReleased();
        this._keyUpListener.ensureReleased();
    }
    render(): React.ReactNode {
        return (<MouseHeldListener renderChildren={(onMouseDown, mouseIsHeldDown) => {
                return (<Scrollable className={cx({
                        DragScrollListener: true,
                        "DragScrollListener--canDrag": this.props.useModifierKey
                            ? this.state.isCmdPressed
                            : true,
                        "DragScrollListener--dragging": mouseIsHeldDown,
                    }, this.props.className)} direction={this.props.direction} onMouseDown={onMouseDown} onScroll={this.props.onScroll} ref={this._scrollableRef} services={this.props.services}>
                            {this.props.children}
                        </Scrollable>);
            }} onMouseDown={this._initDragAndDrop} onMouseMove={this._onMouseMove} onMouseUp={this._onMouseUp} allowMouseDown={this._allowMouseDown} services={this.props.services}/>);
    }
    _scrollableRef = (ref: Scrollable): void => {
        this._scrollable = ref;
        if (this.props.scrollableRef) {
            this.props.scrollableRef.current = ref;
        }
    };
    getDomNode(): HTMLElement {
        return this._scrollable.getDomNode();
    }
    _allowMouseDown = (event: React.MouseEvent): boolean => {
        if (this.props.useModifierKey && !metaOrCtrl(event, this.props.services.browserHost)) {
            return false;
        }
        else {
            return !(this._isHTMLElement(event.target) &&
                !this._canBeDragHandleForContainer(event.target as HTMLElement));
        }
    };
    _initDragAndDrop = (event: React.MouseEvent): void => {
        this._isDragging = true;
        this._lastCoord = {
            x: event.clientX,
            y: event.clientY,
        };
    };
    _onMouseMove = (event: MouseEvent): void => {
        if (this._isDragging) {
            event.preventDefault();
            this.props.onStartDragging?.();
        }
        if (this._lastCoord) {
            this._scrollable.incrementScrollLeft(this._lastCoord.x - event.clientX);
            this._scrollable.incrementScrollTop(this._lastCoord.y - event.clientY);
            this._lastCoord = {
                x: event.clientX,
                y: event.clientY,
            };
        }
    };
    _onMouseUp = (event: MouseEvent): void => {
        if (this._isDragging) {
            this.props.onEndDragging?.();
        }
        this._isDragging = false;
        this._lastCoord = null;
    };
    private _canBeDragHandleForContainer(initialElement: HTMLElement): boolean {
        const reactRoot = this.getDomNode();
        const userInputElements = Set(["TEXTAREA", "SELECT", "INPUT"]);
        return !findFirstAncestorInSubtree((element: Element) => {
            return (userInputElements.has(element.tagName) ||
                (element.tagName === "DIV" && (element as HTMLElement).isContentEditable) ||
                (element as HTMLElement).draggable ||
                (element.classList &&
                    ["LayerPositioner", "Button"].some(c => element.classList.contains(c))));
        }, initialElement, reactRoot, true);
    }
    private _onKeyDown = (event: KeyboardEvent) => {
        if (this.props.useModifierKey && metaOrCtrl(event, this.props.services.browserHost)) {
            this.setState({ isCmdPressed: true });
            this._keyUpListener.update(this.props.services.document.addEventListener("keyup", this._onKeyUp));
        }
    };
    private _onKeyUp = (event: KeyboardEvent) => {
        if (this.props.useModifierKey) {
            this.setState({ isCmdPressed: false });
            if (Maybe.isSome(this._keyUpListener)) {
                this._keyUpListener.ensureReleased();
            }
        }
    };
    private _isHTMLElement(target: EventTarget): target is HTMLElement {
        return ((target as HTMLElement).tagName !== undefined &&
            (target as HTMLElement).blur !== undefined);
    }
}
