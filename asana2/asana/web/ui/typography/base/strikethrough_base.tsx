import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesOptions, Types, TypesProps, TypesHook } from "asana/web/ui/base/types";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useTagName } from "asana/web/ui/util/use_tag_name";
import React from "react";
type StrikethroughAs = "s" | "span";
const defaultElement = "span";
type DefaultElement = typeof defaultElement;
export type StrikethroughBaseProps<T extends StrikethroughAs = DefaultElement> = TypesProps<StrikethroughBaseOptions<T>>;
export type StrikethroughBaseOptions<T extends StrikethroughAs = DefaultElement> = {
    children: React.ReactNode;
    services: UiServiceSet;
} & TypesOptions<T>;
export const StrikethroughBase: Types<StrikethroughBaseOptions> = createComponent<StrikethroughBaseOptions>(({ as = defaultElement, ...props }) => {
    const htmlProps = useStrikethroughBase({ as, ...props });
    return <Base {...htmlProps} as={as}/>;
});
StrikethroughBase.displayName = "StrikethroughBase";
export const useStrikethroughBase: TypesHook<StrikethroughBaseOptions> = createHook<StrikethroughBaseOptions>(({ as = defaultElement, ref: refProp, children, services, ...props }) => {
    const { tx } = services.localization;
    const ref = React.useRef<HTMLSpanElement>(null);
    const tagName = useTagName(ref, as);
    const isNativeStrikethrough = React.useMemo(() => !!tagName && tagName === "s", [tagName]);
    return {
        as,
        ...props,
        ...(isNativeStrikethrough
            ? { children }
            : {
                children: (<>
                                  <ScreenReaderOnly>
                                      {tx("Start of stricken text")}
                                  </ScreenReaderOnly>
                                  {children}
                                  <ScreenReaderOnly>{tx("End of stricken text")}</ScreenReaderOnly>
                              </>),
            }),
        ref: mergeRefs([ref, refProp]),
    };
});
