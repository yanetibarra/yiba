import * as DropdownSpec from "asana/web/logging/specs/base_component/dropdown_spec";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { LunaUiEventWithActionLocation } from "asana/web/services/logging/logging_service";
import { DeprecatedDropdown } from "asana/web/ui/dropdown/deprecated/deprecated_dropdown";
import { LayerAnchor, Side, Align } from "asana/web/ui/layer_core/layer_anchor";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import * as UniqueId from "asana/web/ui/util/unique_id";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export { Side, Align } from "asana/web/ui/layer_core/layer_anchor";
export interface DeprecatedDropdownButtonProps {
    button: React.ReactElement<DropdownButtonButtonProps>;
    className?: string;
    dropdownClassName?: string;
    dropdownContents: React.ReactElement<any> | (() => React.ReactElement<any>);
    layerSide?: Side;
    layerAlign?: Align;
    isDropdownVisibleOnFirstRender?: boolean;
    onDropdownOpen?: () => void;
    onDropdownClose?: (isClosedByDropdownContents: boolean) => void;
    logEvent?: DropdownButtonLogEvent;
    services: UiServiceSet;
}
export interface DeprecatedDropdownButtonState {
    isDropdownVisible: boolean;
}
export interface DropdownButtonButtonProps {
    className?: string;
    isExpanded?: boolean;
    onClick?: React.ReactEventHandler;
    onKeyDown?: React.ReactEventHandler;
    id?: string | null;
}
export type DropdownButtonLogEvent = LunaUiEventWithActionLocation;
export class DeprecatedDropdownButton extends PureComponent<DeprecatedDropdownButtonProps, DeprecatedDropdownButtonState> {
    static readonly displayName = "DeprecatedDropdownButton";
    private _buttonId = UniqueId.claim();
    private _dropdownId = UniqueId.claim();
    constructor(props: DeprecatedDropdownButtonProps) {
        super(props);
        this.state = {
            isDropdownVisible: props.isDropdownVisibleOnFirstRender || false,
        };
    }
    render(): React.ReactNode {
        const button = this.props.button;
        const buttonId = this.props.button.props.id ?? this._buttonId;
        const dropdownContents = this.state.isDropdownVisible && typeof this.props.dropdownContents === "function"
            ? this.props.dropdownContents()
            : this.props.dropdownContents;
        const dropdownId = typeof dropdownContents === "function"
            ? () => this._dropdownId
            : (dropdownContents.props.id ?? this._dropdownId);
        const layerContents = this.state.isDropdownVisible ? (<DeprecatedDropdown ariaLabelledBy={buttonId} className={this.props.dropdownClassName} id={dropdownId} services={this.props.services}>
                {React.cloneElement(typeof dropdownContents === "function" ? dropdownContents() : dropdownContents, {
                onHide: this._dropdownContentsOnHide,
            })}
            </DeprecatedDropdown>) : null;
        return (<LayerAnchor isLayerVisible={!!this.state.isDropdownVisible} layerContents={layerContents} layerAlign={this.props.layerAlign ?? Align.Start} layerSide={this.props.layerSide ?? Side.Below} hidesOnMouseDownOutside onHide={this.hideDropdown} services={this.props.services} anchorRef={null}>
                {React.cloneElement(button, {
                "aria-controls": dropdownId,
                "aria-expanded": this.state.isDropdownVisible,
                className: withHighlightSol(cx({
                    "is-dropdownVisible": this.state.isDropdownVisible,
                }, this.props.className, button.props.className), { type: "deprecated" }),
                id: buttonId,
                onClick: this._onButtonClick,
                onKeyDown: this._onKeyDown,
            } as DropdownButtonButtonProps)}
            </LayerAnchor>);
    }
    hideDropdown = (): void => {
        this.setState({ isDropdownVisible: false });
        if (this.props.onDropdownClose) {
            this.props.services.logger.runWithMetadata<DropdownSpec.DropdownEvents>({
                semanticAction: "MenuClosed",
                specId: DropdownSpec.SpecId.DropdownEvents,
            }, () => this.props.onDropdownClose!(false));
        }
    };
    showDropdown = (): void => {
        this.setState({ isDropdownVisible: true });
        if (this.props.onDropdownOpen) {
            this.props.services.logger.runWithMetadata<DropdownSpec.DropdownEvents>({
                semanticAction: "MenuOpened",
                specId: DropdownSpec.SpecId.DropdownEvents,
            }, () => this.props.onDropdownOpen!());
        }
    };
    isDropdownVisible = (): boolean => {
        return this.state.isDropdownVisible;
    };
    private _dropdownContentsOnHide = () => {
        this.setState({ isDropdownVisible: false });
        if (this.props.onDropdownClose) {
            this.props.onDropdownClose(true);
        }
    };
    private _onButtonClick = (event: React.MouseEvent) => {
        const desiredVisibility = !this.state.isDropdownVisible;
        if (desiredVisibility && this.props.logEvent) {
            this.props.services.logger.buildAndLogUserActionEvent(this.props.logEvent);
        }
        this.setState({
            isDropdownVisible: desiredVisibility,
        });
        if (desiredVisibility && this.props.onDropdownOpen) {
            this.props.services.logger.runWithMetadata<DropdownSpec.DropdownEvents>({
                semanticAction: "MenuOpened",
                specId: DropdownSpec.SpecId.DropdownEvents,
            }, () => this.props.onDropdownOpen!());
        }
        if (!desiredVisibility && this.props.onDropdownClose) {
            this.props.services.logger.runWithMetadata<DropdownSpec.DropdownEvents>({
                semanticAction: "MenuClosed",
                specId: DropdownSpec.SpecId.DropdownEvents,
            }, () => this.props.onDropdownClose!(false));
        }
        if (this.props.button.props.onClick) {
            this.props.button.props.onClick(event);
        }
        event.preventDefault();
        event.stopPropagation();
    };
    private _onKeyDown = (event: React.KeyboardEvent) => {
        if (this.props.button.props.onKeyDown) {
            this.props.button.props.onKeyDown(event);
        }
    };
}
