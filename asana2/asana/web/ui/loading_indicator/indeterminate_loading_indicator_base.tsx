import { LiveRegion, type LiveRegionOptions } from "asana/web/ui/a11y/live_region";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, Types, TypesHook } from "asana/web/ui/base/types";
import React from "react";
export interface IndeterminateLoadingIndicatorBaseOptions<T extends TypesAs = "div"> extends LiveRegionOptions<T> {
    hiddenScreenReaderText?: string;
}
export const IndeterminateLoadingIndicatorBase: Types<IndeterminateLoadingIndicatorBaseOptions> = createComponent<IndeterminateLoadingIndicatorBaseOptions>(({ hiddenScreenReaderText, children, ...props }) => {
    const hiddenText = hiddenScreenReaderText ? (<ScreenReaderOnly>{hiddenScreenReaderText}</ScreenReaderOnly>) : null;
    return (<LiveRegion {...useIndeterminateLoadingIndicatorBase(props)}>
                    {children as React.ReactNode}
                    {hiddenText}
                </LiveRegion>);
});
IndeterminateLoadingIndicatorBase.displayName = "IndeterminateLoadingIndicatorBase";
export const useIndeterminateLoadingIndicatorBase: TypesHook<IndeterminateLoadingIndicatorBaseOptions> = createHook<IndeterminateLoadingIndicatorBaseOptions>(props => ({
    as: "div",
    ...props,
    role: "region",
    "aria-busy": "true",
}));
