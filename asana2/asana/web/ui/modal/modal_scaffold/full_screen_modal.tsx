import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ModalOverlay } from "asana/web/ui/modal/modal_scaffold/modal_overlay";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import * as Functions from "luna/web/tsutil/functions";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import type { CSSTransitionProps } from "react-transition-group/CSSTransition";
const TRANSITION_MS = 300;
export interface FullScreenModalProps {
    className?: string;
    renderTransitionAwareChildren?: (hasFinishedTransition: boolean) => React.ReactNode;
    onEscKeyDown?: () => void;
    onDismissFocus?: () => void;
    services: UiServiceSet;
    isResponsive?: boolean;
    ariaLabel?: string;
}
export interface FullScreenModalState {
    hasFinishedTransition: boolean;
}
export class FullScreenModal extends PureComponent<FullScreenModalProps, FullScreenModalState> {
    static readonly displayName = "FullScreenModal";
    state: FullScreenModalState = {
        hasFinishedTransition: false,
    };
    private readonly _transitionTimeout = new ReleasableRef();
    componentDidMount(): void {
        this._transitionTimeout.update(this.props.services.chronometer.timeout(() => {
            this.setState({
                hasFinishedTransition: true,
            });
        }, TRANSITION_MS));
    }
    componentWillUnmount(): void {
        this._transitionTimeout.ensureReleased();
    }
    private _onKeyDown = (event: React.KeyboardEvent): void => {
        switch (event.key) {
            case "Escape":
                if (event.defaultPrevented) {
                    break;
                }
                this.props.onEscKeyDown?.();
                break;
        }
    };
    render(): React.ReactNode {
        return (<ModalOverlay className={this.props.className} onClick={Functions.noop} onKeyDown={this._onKeyDown} onDismissFocus={this.props.onDismissFocus} services={this.props.services}>
                <TransitionGroup component="div" className={cx({
                "FullScreenModal--isResponsive": this.props.isResponsive,
            }, "FullScreenModal-modal")} role="dialog" aria-modal aria-label={this.props.ariaLabel}>
                    <CSSTransition key="FullScreenModal-modal" classNames={{
                appear: "FullScreenModal-modal--hidden",
                appearActive: "FullScreenModal-modal--appear",
                enter: undefined,
                exit: undefined,
            }} appear enter={false} exit={false} timeout={{
                enter: undefined,
                exit: undefined,
                appear: TRANSITION_MS,
            } as CSSTransitionProps["timeout"]}>
                        {this.props.renderTransitionAwareChildren
                ? this.props.renderTransitionAwareChildren(this.state.hasFinishedTransition)
                : null}
                    </CSSTransition>
                </TransitionGroup>
            </ModalOverlay>);
    }
}
