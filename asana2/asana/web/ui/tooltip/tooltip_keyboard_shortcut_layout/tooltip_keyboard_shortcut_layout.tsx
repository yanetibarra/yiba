import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface TooltipKeyboardShortcutLayoutProps {
    primaryChildren: React.ReactNode;
    keyboardShortcutLabel: React.ReactNode;
    keyboardShortcutDisplayMode?: TooltipKeyboardShortcutLayoutKeyboardShortcutDisplayMode;
}
export type TooltipKeyboardShortcutLayoutKeyboardShortcutDisplayMode = "Block" | "Inline";
export class TooltipKeyboardShortcutLayout extends PureComponent<TooltipKeyboardShortcutLayoutProps, {}> {
    static readonly displayName = "TooltipKeyboardShortcutLayout";
    render(): React.ReactNode {
        const { keyboardShortcutDisplayMode = "Inline" } = this.props;
        return (<div className={withHighlightSol("TooltipKeyboardShortcutLayout")}>
                {this.props.primaryChildren}
                <div className={cx({
                "TooltipKeyboardShortcutLayout-keyboardShortcut--displayInline": keyboardShortcutDisplayMode === "Inline",
            }, "TooltipKeyboardShortcutLayout-keyboardShortcut")}>
                    {this.props.keyboardShortcutLabel}
                </div>
            </div>);
    }
}
