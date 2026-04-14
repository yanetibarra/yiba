import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { PositionAnimatorContext, type PositionAnimatorContextType, } from "asana/web/ui/animation/position_animator_context";
import PureComponent from "luna/web/framework/pure_component";
import type Releasable from "luna/web/tsutil/releasable";
import shallowEqual from "luna/web/tsutil/shallow_equal";
import React from "react";
const DEFAULT_TRANSITION_DURATION_MS = 200;
export interface PositionAnimatorProps {
    className?: string;
    animateOnChange: Record<string, unknown>;
    children?: React.ReactNode;
    services: UiServiceSet;
    transitionDurationMs?: number;
}
export class PositionAnimator<T = {}> extends PureComponent<PositionAnimatorProps, {}> {
    static readonly displayName = "PositionAnimator";
    static readonly contextType: typeof PositionAnimatorContext = PositionAnimatorContext;
    context!: PositionAnimatorContextType;
    private _ref = React.createRef<HTMLDivElement>();
    private _transitionFromRect: ClientRect | undefined;
    private _transitionEndTimeout: Releasable | undefined;
    onBeforeAnimateFromContext(keysWithChangedValues: string[]): void {
        if (keysWithChangedValues.some(key => key in this.props.animateOnChange)) {
            this._onBeforeAnimate();
        }
    }
    componentDidMount(): void {
        const { flipManager } = this.context;
        if (flipManager) {
            if (typeof flipManager.onPositionAnimatorMount !== "function" ||
                typeof flipManager.onPositionAnimatorUnmount !== "function") {
                throw new Error("Invalid flipManager context in PositionAnimator.");
            }
            flipManager.onPositionAnimatorMount(this);
        }
    }
    UNSAFE_componentWillReceiveProps(nextProps: PositionAnimatorProps): void {
        if (!shallowEqual(this.props.animateOnChange, nextProps.animateOnChange)) {
            this._onBeforeAnimate();
        }
    }
    componentDidUpdate(): void {
        if (this._transitionFromRect && this._ref.current) {
            const element = this._ref.current;
            element.style.transition = "";
            const newRect = element.getBoundingClientRect();
            element.style.transform =
                `translate(` +
                    `${this._transitionFromRect.left - newRect.left}px,` +
                    `${this._transitionFromRect.top - newRect.top}px)`;
            this.props.services.window.requestAnimationFrame(() => {
                const transitionDurationMs = this.props.transitionDurationMs ?? DEFAULT_TRANSITION_DURATION_MS;
                element.style.transition = `transform ${transitionDurationMs}ms`;
                element.style.pointerEvents = "none";
                element.style.transform = "";
                this._transitionEndTimeout = this.props.services.chronometer.timeout(this._onTransitionEnd, transitionDurationMs + 50);
            });
        }
        this._transitionFromRect = undefined;
    }
    componentWillUnmount(): void {
        this.context.flipManager?.onPositionAnimatorUnmount(this);
        this._releaseTransitionEndTimeout();
    }
    render(): React.ReactNode {
        return (<div className={this.props.className} ref={this._ref} onTransitionEnd={this._onTransitionEnd}>
                {this.props.children}
            </div>);
    }
    private _onBeforeAnimate() {
        if (!this._ref.current || this._transitionFromRect) {
            return;
        }
        this._transitionFromRect = this._ref.current.getBoundingClientRect();
    }
    private _onTransitionEnd = () => {
        this._releaseTransitionEndTimeout();
        if (this._ref.current) {
            this._ref.current.style.transition = "";
            this._ref.current.style.pointerEvents = "";
        }
    };
    private _releaseTransitionEndTimeout() {
        if (!this._transitionEndTimeout?.isReleased()) {
            this._transitionEndTimeout?.release();
        }
        this._transitionEndTimeout = undefined;
    }
}
