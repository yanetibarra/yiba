import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type * as ModalService from "asana/web/services/modal_service";
import { SolPlaygroundTuningContext, isPlaygroundAnimationEnabled, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { ModalTransitioner } from "asana/web/ui/modal/modal_manager/modal_transitioner";
import type SubscriptionManager from "luna/web/tsutil/subscription_manager";
import SubscriptionManagerImpl from "luna/web/tsutil/subscription_manager_impl";
import React from "react";
export interface ModalManagerModalState extends ModalService.ModalArgs {
    id: number;
    injectedProps: ModalService.InjectedProps;
}
export interface ModalManager {
    addModal: (modalArgs: ModalService.ModalArgs) => void;
}
export interface ModalManagerProps {
    services: UiServiceSet;
}
export interface ModalManagerState {
    nextId: number;
    modals: ModalManagerModalState[];
}
export class ModalManager extends React.Component<ModalManagerProps, ModalManagerState> {
    static readonly displayName = "ModalManager";
    state: ModalManagerState = {
        modals: [],
        nextId: 0,
    };
    private _anyModalActiveSubscriptionManager = new SubscriptionManagerImpl(false);
    addModal = (modalArgs: ModalService.ModalArgs): void => {
        this.setState(state => this._addModalToState(state, modalArgs));
    };
    closeTopModal = (): void => {
        this.setState(state => ({
            modals: state.modals.slice(0, -1),
        }));
    };
    clearModals = (): void => {
        this.setState({ modals: [] });
    };
    getActiveModalsForLogging(): string[] {
        return this.state.modals
            .filter(modal => modal.isCelebration !== true)
            .map(modal => modal.componentNameForLogging);
    }
    componentDidUpdate(): void {
        this._anyModalActiveSubscriptionManager.requestSet(this.state.modals.filter(modal => modal.isCelebration !== true).length > 0);
    }
    anyModalActiveSubscriptionManager(): SubscriptionManager<boolean> {
        return this._anyModalActiveSubscriptionManager;
    }
    render(): React.ReactNode {
        return (<SolPlaygroundTuningContext.Consumer>
                {tuningContext => {
                const playgroundAnimationEnabled = isPlaygroundAnimationEnabled(tuningContext);
                return (<div className="ModalManager">
                            {this.state.modals.map(({ renderModal, id, injectedProps }) => {
                        return playgroundAnimationEnabled ? (<ModalTransitioner key={id} services={this.props.services} onHide={injectedProps.onHide} renderModal={({ onHide }) => renderModal({ ...injectedProps, onHide })}/>) : (React.cloneElement(renderModal(injectedProps), {
                            key: id,
                        }));
                    })}
                        </div>);
            }}
            </SolPlaygroundTuningContext.Consumer>);
    }
    private _addModalToState = (state: ModalManagerState, modalArgs: ModalService.ModalArgs) => {
        const newModalId = state.nextId;
        return {
            modals: [
                ...state.modals,
                {
                    ...modalArgs,
                    id: newModalId,
                    injectedProps: {
                        onHide: () => {
                            this.setState(prevState => ({
                                modals: prevState.modals.filter(modal => modal.id !== newModalId),
                            }));
                        },
                    },
                },
            ],
            nextId: state.nextId + 1,
        };
    };
}
