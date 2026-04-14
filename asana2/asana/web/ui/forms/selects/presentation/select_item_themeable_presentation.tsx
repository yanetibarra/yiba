import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { HStack, type HStackProps } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { Typography } from "asana/web/ui/typography/typography";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface SelectItemThemeablePresentationProps extends Omit<HStackProps<"div">, "as"> {
    className?: string;
    services: UiServiceSet;
    children?: React.ReactNode;
    isDisabled?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    description?: React.ReactNode;
}
export const SelectItemThemeablePresentation: React.ForwardRefComponent<HTMLDivElement, SelectItemThemeablePresentationProps> = React.forwardRef<HTMLDivElement, SelectItemThemeablePresentationProps>(({ className, children, isDisabled, leftIcon, rightIcon, description, services, ...rest }, ref) => {
    const themeConsistency = services.experiments.enabled("dsys_menu_select_item_theme_consistency");
    return (<HStack {...rest} as="div" align="center" gap="spacing-8" className={withHighlightSol(cx({
            "SelectItemThemeablePresentation--isDisabled": isDisabled,
            "SelectItemThemeablePresentation--hasDescription": !!description,
            "SelectItemThemeablePresentation--themeConsistency": themeConsistency,
        }, "SelectItemThemeablePresentation", className), { type: "buildingBlock" })} ref={ref}>
                <div className="SelectItemThemeablePresentation-leftIcon">{leftIcon}</div>
                {description ? (<VStack className="SelectItemThemeablePresentation-center">
                        <InlineText className="SelectItemThemeablePresentation-main" overflow="truncate" size="medium">
                            {children}
                        </InlineText>
                        <Typography className="SelectItemThemeablePresentation-description" overflow="wrap" size="small">
                            {description}
                        </Typography>
                    </VStack>) : (<InlineText className="SelectItemThemeablePresentation-main" overflow="truncate" size="medium">
                        {children}
                    </InlineText>)}
                {rightIcon ? (<div className="SelectItemThemeablePresentation-rightIcon">{rightIcon}</div>) : null}
            </HStack>);
});
SelectItemThemeablePresentation.displayName = "SelectItemThemeablePresentation";
