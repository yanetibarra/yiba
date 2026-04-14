import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { TxFragment } from "asana/web/services/localization/localization_service";
import { type DeprecatedMenuItemProps, MenuItemSize, } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
import { DeprecatedMenuItem } from "asana/web/ui/dropdown/deprecated/menu/items/deprecated_menu_item";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TypographyPresentation } from "asana/web/ui/typography/presentation/typography_presentation";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface DeprecatedMenuItemWithDescriptionProps extends DeprecatedMenuItemProps {
    className?: string;
    isSelected?: boolean;
    label: React.ReactNode;
    description: string | TxFragment;
    isDisabled?: boolean;
    services: UiServiceSet;
}
export class DeprecatedMenuItemWithDescription extends PureComponent<DeprecatedMenuItemWithDescriptionProps, {}> {
    static readonly displayName = "DeprecatedMenuItemWithDescription";
    render(): React.ReactNode {
        const allProps: DeprecatedMenuItemWithDescriptionProps = {
            ...this.props,
            className: withHighlightSol(cx({
                DeprecatedMenuItemWithDescription: true,
                "DeprecatedMenuItemWithDescription-isDisabled": !!this.props.isDisabled,
            }, this.props.className), { type: "deprecated" }),
            label: (<VStack className="DeprecatedMenuItemWithDescription-content">
                    <TypographyPresentation size="medium" overflow="wrap" as="div">
                        {this.props.label}
                    </TypographyPresentation>
                    <TypographyPresentation size="small" overflow="wrap" color="weak" as="div" className="DeprecatedMenuItemWithDescription-description">
                        {this.props.description}
                    </TypographyPresentation>
                </VStack>),
            itemSize: MenuItemSize.Flexible,
            onClick: this.props.isDisabled ? undefined : this.props.onClick,
            onItemSelect: this.props.isDisabled ? undefined : this.props.onItemSelect,
        };
        return <DeprecatedMenuItem {...allProps} services={this.props.services}/>;
    }
}
