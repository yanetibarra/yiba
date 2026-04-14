import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { TabIndex } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { ThemeableDraggableCardPresentation } from "asana/web/ui/card/internal/themeable_draggable_card_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React, { type AriaRole } from "react";
import type * as ReactDnd from "react-dnd";
import * as HTML5Backend from "react-dnd-html5-backend";
export interface DraggableCardProps {
    className?: string;
    wrapperClassName?: string;
    isDropZone: boolean;
    isActive?: boolean;
    isSelected: boolean;
    isDisabled?: boolean;
    children?: React.ReactNode;
    services: UiServiceSet;
    onClick?: React.MouseEventHandler<HTMLDivElement>;
    onMouseDown?: React.MouseEventHandler<HTMLDivElement>;
    onMouseEnter?: React.MouseEventHandler<HTMLDivElement>;
    onMouseLeave?: React.MouseEventHandler<HTMLDivElement>;
    onMouseMove?: React.MouseEventHandler<HTMLDivElement>;
    onFocus?: React.FocusEventHandler<HTMLDivElement>;
    onBlur?: React.FocusEventHandler<HTMLDivElement>;
    onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>;
    role?: AriaRole;
    tabIndex?: TabIndex;
    ariaLabel?: string;
    isDragPreview: boolean;
    connectDragPreview?: ReactDnd.ConnectDragPreview;
    connectDragSource?: ReactDnd.ConnectDragSource;
    isDragging?: boolean;
}
export class DraggableCard extends PureComponent<DraggableCardProps, {}> {
    static readonly displayName = "DraggableCard";
    private _rootDivElement!: HTMLDivElement;
    private _divElement!: HTMLDivElement;
    getDOMNode(): HTMLDivElement {
        return this._rootDivElement;
    }
    scrollIntoView(arg?: boolean | ScrollIntoViewOptions): void {
        try {
            this._rootDivElement?.scrollIntoView(arg);
        }
        catch (e) {
            console.warn(e);
        }
    }
    focus(options?: {
        preventScroll?: boolean;
    }): void {
        this._divElement?.focus(options);
    }
    componentDidMount(): void {
        const browserHost = this.props.services.browserHost;
        if (this.props.connectDragPreview) {
            this.props.connectDragPreview(HTML5Backend.getEmptyImage(), {
                captureDraggingState: browserHost.isIe() || browserHost.isLegacyEdge(),
            });
        }
    }
    render(): React.ReactNode {
        if (this.props.connectDragSource) {
            return this.props.connectDragSource(this._renderCard());
        }
        return this._renderCard();
    }
    private _renderCard() {
        return (<div ref={this._onRootDivRef} className={withHighlightSol(this.props.wrapperClassName)}>
                <ThemeableDraggableCardPresentation isSelected={this.props.isSelected} isDisabled={!!this.props.isDisabled} isDragPreview={this.props.isDragPreview} isDropZone={this.props.isDropZone} isDragging={!!this.props.isDragging} isClickable={this.props.onClick !== undefined} isActive={this.props.isActive || false} element={this._renderDiv()}/>
            </div>);
    }
    private _onRootDivRef = (rootDivElement: HTMLDivElement) => {
        this._rootDivElement = rootDivElement;
    };
    private _onRef = (divElement: HTMLDivElement) => {
        this._divElement = divElement;
    };
    private _onClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!this.props.isDisabled && this.props.onClick) {
            this.props.onClick(e);
        }
    };
    private _onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (this.props.isDisabled) {
            return;
        }
        if (this.props.onKeyDown) {
            this.props.onKeyDown(e);
        }
    };
    private _renderDiv() {
        return (<div className={cx("DraggableCard", this.props.className)} onClick={this._onClick} onMouseDown={this.props.onMouseDown} onMouseEnter={this.props.onMouseEnter} onMouseLeave={this.props.onMouseLeave} onMouseMove={this.props.onMouseMove} onFocus={this.props.onFocus} onBlur={this.props.onBlur} onKeyDown={this._onKeyDown} role={this.props.role} tabIndex={this.props.tabIndex} aria-label={this.props.ariaLabel} ref={this._onRef}>
                {this.props.children}
            </div>);
    }
}
