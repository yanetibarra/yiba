import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ResizeListener } from "asana/web/ui/scrollable/resize_listener";
import type { Scrollable } from "asana/web/ui/scrollable/scrollable";
import type { ScrollableEventHandler } from "asana/web/ui/scrollable/scrollable_types";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import type Releasable from "luna/web/tsutil/releasable";
import React from "react";
import ReactDOM from "react-dom";
export type DynamicBorderScrollableInjectedProps = {
    className?: string;
    onScroll: ScrollableEventHandler;
    services: UiServiceSet;
};
export interface DynamicBorderScrollableProps {
    className?: string;
    contentClassName?: string;
    onScroll?: ScrollableEventHandler;
    renderScrollable: (props: React.PropsWithChildren<DynamicBorderScrollableInjectedProps> & React.RefAttributes<Scrollable>) => React.ReactNode;
    children?: (({ canScrollUp, canScrollDown }: DynamicBorderScrollableState) => React.ReactNode) | React.ReactNode;
    disableTopShadow?: boolean;
    services: UiServiceSet;
}
export interface DynamicBorderScrollableState {
    canScrollUp: boolean;
    canScrollDown: boolean;
}
const BUFFER_PX = 5;
export class InnerComponent extends PureComponent<DynamicBorderScrollableProps & {
    scrollableRef?: React.Ref<Scrollable>;
}, DynamicBorderScrollableState> {
    static readonly displayName = "DynamicBorderScrollable";
    state: DynamicBorderScrollableState = {
        canScrollUp: false,
        canScrollDown: false,
    };
    private _rafReleasable: Releasable | null = null;
    private _internalScrollableRef: React.RefObject<Scrollable> = React.createRef();
    componentDidMount(): void {
        this._queueUpdate();
    }
    componentWillUnmount(): void {
        this._releaseRaf();
    }
    render(): React.ReactNode {
        const children = typeof this.props.children === "function"
            ? this.props.children({
                canScrollUp: this.state.canScrollUp,
                canScrollDown: this.state.canScrollDown,
            })
            : this.props.children;
        return (<div className={cx({
                DynamicBorderScrollable: true,
                "DynamicBorderScrollable--canScrollUp": this.state.canScrollUp && !this.props.disableTopShadow,
                "DynamicBorderScrollable--canScrollDown": this.state.canScrollDown,
            }, this.props.className)}>
                {this.props.renderScrollable({
                className: "DynamicBorderScrollable-scrollable",
                onScroll: e => {
                    if (this.props.onScroll) {
                        this.props.onScroll(e);
                    }
                    this._queueUpdate();
                },
                ref: this._scrollableRef(),
                services: this.props.services,
                children: (<div className={cx("DynamicBorderScrollable-content", this.props.contentClassName)}>
                            <ResizeListener onResize={this._queueUpdate} services={this.props.services}/>
                            {...children instanceof Array ? children : [children]}
                        </div>),
            })}
            </div>);
    }
    _scrollableRef = (): React.RefObject<Scrollable> => {
        const consumerProvidedCallbackRef = this.props.scrollableRef && !this.props.scrollableRef.hasOwnProperty("current");
        if (consumerProvidedCallbackRef) {
            this.props.services.errorNotification.panic("DynamicBorderScrollable requires a RefObject, not a callback ref, since it needs access to the enclosed component instance");
        }
        return ((this.props.scrollableRef as React.RefObject<Scrollable>) || this._internalScrollableRef);
    };
    private _queueUpdate = () => {
        if (!this._rafReleasable) {
            this._rafReleasable = this.props.services.window.requestAnimationFrame(this._maybeUpdateBorders);
        }
    };
    private _maybeUpdateBorders = () => {
        this._releaseRaf();
        const scrollableRef = this._scrollableRef();
        if (scrollableRef.current) {
            const scrollNode = ReactDOM.findDOMNode(scrollableRef.current) as HTMLElement | null;
            if (scrollNode) {
                this.setState({
                    canScrollUp: scrollNode.scrollTop > BUFFER_PX,
                    canScrollDown: scrollNode.scrollHeight - scrollNode.clientHeight - scrollNode.scrollTop >
                        BUFFER_PX,
                });
            }
        }
    };
    private _releaseRaf = () => {
        if (this._rafReleasable) {
            this._rafReleasable.release();
            this._rafReleasable = null;
        }
    };
}
export const DynamicBorderScrollable: React.ForwardRefComponent<Scrollable, DynamicBorderScrollableProps> = React.forwardRef<Scrollable, DynamicBorderScrollableProps>((props, ref) => (<InnerComponent {...props} scrollableRef={ref}/>));
DynamicBorderScrollable.displayName = "DynamicBorderScrollable";
