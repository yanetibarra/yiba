import { Base } from "asana/web/ui/base/base";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { type VStackProps, VStack } from "asana/web/ui/stack/v_stack";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface RadioOrCheckboxGroupStructureOptions<T extends TypesAs = DefaultElement> extends TypesOptions<T> {
    className?: string;
    children: React.ReactElement<{}>[];
    legend?: React.ReactElement<{
        className?: string;
    }>;
    legendGap?: VStackProps["gap"];
    gap?: VStackProps["gap"];
}
export type RadioOrCheckboxGroupStructureProps<T extends TypesAs = DefaultElement> = TypesProps<RadioOrCheckboxGroupStructureOptions<T>>;
type DefaultElement = "fieldset";
export const RadioOrCheckboxGroupStructure: Types<TypesOptions> = createComponent(({ as = "fieldset", className, children, legend, legendGap = "spacing-8", gap = "spacing-16", ...domProps }) => {
    return (<Base as={as} className={cx("RadioOrCheckboxGroupStructure", className)} {...domProps}>
                {legend &&
            React.cloneElement(legend, {
                className: cx("RadioOrCheckboxGroupStructure-legend", `RadioOrCheckboxGroupStructure-legend--spacing-${legendGap}`, legend.props.className),
            })}
                <VStack align="start" justify="start" gap={gap}>
                    {children}
                </VStack>
            </Base>);
});
RadioOrCheckboxGroupStructure.displayName = "RadioOrCheckboxGroupStructure";
