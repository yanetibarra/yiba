import { type DeprecatedMenuItemProps, MenuStyle, } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
import { InlineText } from "asana/web/ui/typography/inline_text";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface DeprecatedSectionLabelProps extends DeprecatedMenuItemProps {
    className?: string;
    label: React.ReactNode;
}
export class DeprecatedSectionLabel extends PureComponent<DeprecatedSectionLabelProps, {}> {
    static readonly displayName = "DeprecatedSectionLabel";
    render(): React.ReactNode {
        const maybeStyleClassName = this.props.menuItemStyle !== undefined
            ? `MenuSectionLabel--${MenuStyle[this.props.menuItemStyle!]!.toLowerCase()}`
            : "";
        return (<div className={cx("MenuSectionLabel", maybeStyleClassName, this.props.className)}>
                <InlineText size="small" color="weak" fontWeight="medium" overflow="truncate">
                    {this.props.label}
                </InlineText>
            </div>);
    }
}
