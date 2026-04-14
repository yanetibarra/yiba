import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { DeprecatedColorPickerCell } from "asana/web/ui/color_picker/deprecated/deprecated_color_picker_cell";
import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface DeprecatedColorPickerProps {
    className?: string;
    selectedColor: ColorHelpers.CustomizationColor;
    onSelectColor: (color: ColorHelpers.CustomizationColor) => void;
    isNaturalFocusDisabled?: boolean;
    subjectName: string;
    services: UiServiceSet;
    size?: DeprecatedColorPickerSize;
}
export type DeprecatedColorPickerSize = "large";
export class DeprecatedColorPicker extends React.PureComponent<DeprecatedColorPickerProps> {
    static readonly displayName = "DeprecatedColorPicker";
    private static _nextId = 0;
    private _id = DeprecatedColorPicker._nextId++;
    render(): React.ReactNode {
        const { tx } = this.props.services.localization;
        const { size } = this.props;
        const className = cx({ [`DeprecatedColorPicker--${size}`]: !!size }, "DeprecatedColorPicker", this.props.className);
        return (<fieldset className={withHighlightSol(className)}>
                <ScreenReaderOnly>
                    <legend>
                        {tx("Pick a color for {subjectName}", {
                subjectName: this.props.subjectName,
            })}
                    </legend>
                </ScreenReaderOnly>
                {this._renderCells()}
            </fieldset>);
    }
    private _renderCells() {
        const { size } = this.props;
        return (<div className={cx({ [`DeprecatedColorPicker-cellsContainer--${size}`]: !!size }, "DeprecatedColorPicker-cellsContainer")}>
                {Object.keys(ColorHelpers.colorStyles).map(colorKey => {
                const color = (ColorHelpers.colorStyles as any)[colorKey];
                return (<DeprecatedColorPickerCell className={cx({ [`DeprecatedColorPicker-cell--${size}`]: !!size }, "DeprecatedColorPicker-cell")} color={color} key={color} onClick={this.props.onSelectColor} isSelected={this.props.selectedColor === color} isNaturalFocusDisabled={this.props.isNaturalFocusDisabled} groupId={`DeprecatedColorPicker-${this._id}`} services={this.props.services} size={this.props.size}/>);
            })}
            </div>);
    }
}
