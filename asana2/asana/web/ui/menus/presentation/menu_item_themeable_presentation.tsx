import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useSolPlaygroundTuningContext } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { HStack, type HStackProps } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { Typography } from "asana/web/ui/typography/typography";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export const MENU_ITEM_ICON_GAP = "spacing-8";
export type MenuItemThemeablePresentationItemIcon = React.ReactElement<{
    className?: string;
}>;
export type MenuItemThemeablePresentationElementName = "div" | "a";
export type MenuItemThemeablePresentationOptions<T extends MenuItemThemeablePresentationElementName = "div"> = HStackProps<T> & {
    className?: string;
    services: UiServiceSet;
    children?: React.ReactNode;
    isDisabled?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    description?: React.ReactNode;
    isSelectable?: boolean;
};
export type MenuItemThemeablePresentationProps<T extends MenuItemThemeablePresentationElementName = "div"> = TypesProps<MenuItemThemeablePresentationOptions<T>> & {};
export const MenuItemThemeablePresentation: Types<MenuItemThemeablePresentationOptions<"div">> = createComponent<MenuItemThemeablePresentationOptions>(({ as = "div", className, children, isSelectable, isDisabled, leftIcon, rightIcon, description, services, ...rest }) => {
    const themeConsistency = services.experiments.enabled("dsys_menu_select_item_theme_consistency");
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    const leftIconConsideringPlayground = solPlaygroundTuningContext?.declutterIcons
        ? null
        : leftIcon;
    return (<HStack {...rest} as={as} align="center" gap={MENU_ITEM_ICON_GAP} className={withHighlightSol(cx({
            "MenuItemThemeablePresentation--isDisabled": isDisabled,
            "MenuItemThemeablePresentation--hasDescription": !!description,
            "MenuItemThemeablePresentation--themeConsistency": themeConsistency,
        }, "MenuItemThemeablePresentation", className), { type: "buildingBlock" })}>
                    {leftIconConsideringPlayground || isSelectable ? (<div className="MenuItemThemeablePresentation-leftIcon">
                            {leftIconConsideringPlayground}
                        </div>) : null}
                    {description ? (<VStack className="MenuItemThemeablePresentation-center">
                            <InlineText className="MenuItemThemeablePresentation-main" overflow="truncate" size="medium">
                                {children}
                            </InlineText>
                            <Typography className="MenuItemThemeablePresentation-description" overflow="wrap" size="small">
                                {description}
                            </Typography>
                        </VStack>) : (<InlineText className="MenuItemThemeablePresentation-main" overflow="truncate" size="medium">
                            {children}
                        </InlineText>)}
                    {rightIcon ? (<div className="MenuItemThemeablePresentation-rightIcon">{rightIcon}</div>) : null}
                </HStack>);
});
MenuItemThemeablePresentation.displayName = "MenuItemThemeablePresentation";
