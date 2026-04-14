import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { CustomRadioButton } from "asana/web/ui/forms/checkable_inputs/custom_radio_button";
import { CheckMiniIcon } from "asana/web/ui/icons/check_mini_icon";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface DeprecatedColorPickerCellProps {
    className?: string;
    color: ColorHelpers.CustomizationColor;
    groupId: string;
    isSelected: boolean;
    onClick: (color: ColorHelpers.CustomizationColor) => void;
    services: UiServiceSet;
    size?: DeprecatedColorPickerCellSize;
    isNaturalFocusDisabled?: boolean;
}
export type DeprecatedColorPickerCellSize = "small" | "large";
export interface DeprecatedColorPickerCellState {
    isRadioFocused: boolean;
}
export class DeprecatedColorPickerCell extends React.PureComponent<DeprecatedColorPickerCellProps> {
    static readonly displayName = "DeprecatedColorPickerCell";
    static defaultProps: Partial<DeprecatedColorPickerCellProps> = {
        size: "small",
    };
    state: DeprecatedColorPickerCellState = {
        isRadioFocused: false,
    };
    render(): React.ReactNode {
        const a11yColorName = ColorHelpers.humanReadableNameForColor(this.props.color, this.props.services.localization, this.props.services.errorNotification);
        return (<CustomRadioButton aria-label={a11yColorName} className={this._getClassName()} checked={this.props.isSelected} tabIndex={this.props.isNaturalFocusDisabled ? -1 : 0} name={`DeprecatedColorPickerCell-${this.props.groupId}-${this.props.color}`} onBlur={this._onBlurRadio} onChange={this._onCheckRadio} onFocus={this._onFocusRadio} services={this.props.services}>
                {this._renderMaybeCheckIcon()}
            </CustomRadioButton>);
    }
    private _getColorClassName() {
        return ColorHelpers.styleNameForColor(this.props.color);
    }
    private _renderMaybeCheckIcon() {
        return this.props.isSelected ? (<CheckMiniIcon className="DeprecatedColorPickerCell-checkIcon" size={this.props.size}/>) : null;
    }
    private _onFocusRadio = () => {
        this.setState({ isRadioFocused: true });
    };
    private _onBlurRadio = () => {
        this.setState({ isRadioFocused: false });
    };
    private _onCheckRadio = (event: React.FormEvent<HTMLElement>) => {
        event.stopPropagation();
        event.preventDefault();
        this.props.onClick(this.props.color);
    };
    private _getClassName() {
        return cx({
            "DeprecatedColorPickerCell--radioFocused": this.state.isRadioFocused,
        }, "DeprecatedColorPickerCell", this.props.className, `DeprecatedColorPickerCell--color${this._getColorClassName()}`);
    }
}
