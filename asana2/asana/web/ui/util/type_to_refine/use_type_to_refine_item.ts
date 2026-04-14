import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesHook, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { useMergedHandlers } from "asana/web/ui/util/merge_handlers";
import { TypeToRefineContextReactContext } from "asana/web/ui/util/type_to_refine/type_to_refine_context";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
type DefaultElement = "div";
export type UseTypeToRefineItemOptions<T extends TypesAs = DefaultElement> = TypesOptions<T> & {
    searchableTerm: string | null;
    onItemFound: (id: string) => void;
    services: UiServiceSet;
};
export type UseTypeToRefineItemProps<T extends TypesAs = DefaultElement> = TypesProps<UseTypeToRefineItemOptions<T>>;
export const useTypeToRefineItem: TypesHook<UseTypeToRefineItemOptions<"div">> = createHook<UseTypeToRefineItemOptions>(({ searchableTerm, onItemFound, id: idProp, onKeyDown: onKeyDownProp, ...props }) => {
    const defaultId = useUniqueId();
    const id = idProp ?? defaultId;
    const typeToRefineContext = React.useContext(TypeToRefineContextReactContext) ?? {
        registerItem: Functions.noop,
        unregisterItem: Functions.noop,
        searchResultItemId: Functions.noop,
    };
    React.useEffect(() => {
        if (searchableTerm !== null) {
            typeToRefineContext.registerItem(id, searchableTerm);
        }
        return () => {
            typeToRefineContext.unregisterItem(id);
        };
    }, []);
    const onKeyDown = useMergedHandlers(onKeyDownProp, (event: React.KeyboardEvent<Element>) => {
        const key = event.key.toLowerCase();
        if (key.length !== 1) {
            return;
        }
        if ((key >= "0" && key <= "9") || (key >= "a" && key <= "z")) {
            event.preventDefault();
            const foundItemId = typeToRefineContext.searchResultItemId(key);
            if (foundItemId !== null && onItemFound) {
                onItemFound(foundItemId);
            }
        }
    });
    return {
        ...props,
        id,
        onKeyDown,
    };
});
