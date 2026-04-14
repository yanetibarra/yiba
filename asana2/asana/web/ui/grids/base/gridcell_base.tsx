import * as FocusHelpers from "asana/web/focus_helpers/focus_helpers";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesHook, TypesProps } from "asana/web/ui/base/types";
import { useCommand } from "asana/web/ui/command/command";
import { useCompositeItem, type CompositeItemOptions } from "asana/web/ui/composite/composite_item";
import type { GridStateState } from "asana/web/ui/grids/state/grid_state";
import { useFocusWithin } from "asana/web/ui/util/focus_within/use_focus_within";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import { KeyCode } from "asana/web/util/event_helpers";
import React, { useCallback } from "react";
export type GridcellBaseOptions<T extends TypesAs = "div"> = CompositeItemOptions<T> & {
    isDisabled?: boolean;
    state: GridStateState;
};
export type GridcellBaseProps<T extends TypesAs = "div"> = TypesProps<GridcellBaseOptions<T>>;
export const useGridcellBase: TypesHook<GridcellBaseOptions> = createHook<GridcellBaseOptions>(props => {
    const { state, isDisabled, ref: refProp, id: idProp, onClick: onClickProp, onKeyDown: onKeyDownProp, ...options } = props;
    const defaultId = useUniqueId();
    const id = idProp ?? defaultId;
    const ownRef = React.useRef<HTMLElement>(null);
    const itemIndex = state.items.findIndex(item => item.id === id);
    const rowIndex = Math.floor(itemIndex / state.columns);
    const columnIndex = itemIndex % state.columns;
    const { isFocusedWithin, ref: focusWithinRef } = useFocusWithin(state.services);
    const focusFirstInteractive = useCallback(() => {
        if (!ownRef.current) {
            return;
        }
        const focusableElements = FocusHelpers.focusableNodes(ownRef.current);
        if (focusableElements.length > 1) {
            focusableElements[1].focus();
            return true;
        }
        return false;
    }, []);
    const handleEnterOrSpace = useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) {
            if (focusFirstInteractive()) {
                event.preventDefault();
            }
        }
    }, [focusFirstInteractive]);
    const { move, next, previous, up, down } = state;
    const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
        const target = event.target as HTMLElement;
        if (target !== event.currentTarget && isFocusedWithin) {
            const isEditingText = target.tagName === "INPUT" ||
                target.tagName === "TEXTAREA" ||
                target.getAttribute("contenteditable") === "true";
            if (event.key === "Escape") {
                event.preventDefault();
                move(id);
            }
            else if (!isEditingText) {
                if (event.key === "ArrowRight") {
                    move(next());
                    event.preventDefault();
                }
                else if (event.key === "ArrowLeft") {
                    move(previous());
                    event.preventDefault();
                }
                else if (event.key === "ArrowUp") {
                    move(up());
                    event.preventDefault();
                }
                else if (event.key === "ArrowDown") {
                    move(down());
                    event.preventDefault();
                }
            }
        }
        else if (target === event.currentTarget) {
            const isEnter = event.key === "Enter" || event.keyCode === KeyCode.Enter;
            const isSpace = event.key === " " || event.keyCode === KeyCode.Spacebar;
            if (isEnter || isSpace) {
                handleEnterOrSpace(event);
            }
        }
        onKeyDownProp?.(event);
    }, [isFocusedWithin, move, next, previous, up, down, id, onKeyDownProp, handleEnterOrSpace]);
    const ref = mergeRefs([refProp, focusWithinRef, ownRef]);
    const command = useCommand({
        id,
        disabled: isDisabled,
        role: "gridcell",
        "aria-rowindex": rowIndex + 1,
        "aria-colindex": columnIndex + 1,
        services: state.services,
        onKeyDown: handleKeyDown,
        onClick: onClickProp,
        ref,
        ...options,
    });
    return useCompositeItem<"div">({ state, ...command });
});
export const GridcellBase: React.FC<GridcellBaseProps> = createComponent<GridcellBaseOptions>(props => {
    const htmlProps = useGridcellBase(props);
    return <Base {...htmlProps}/>;
});
GridcellBase.displayName = "GridcellBase";
