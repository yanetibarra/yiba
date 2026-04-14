import { default as KeyboardShortcutManager, type ShortcutConfig, } from "asana/web/keyboard_shortcuts/keyboard_shortcut_manager";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export { KeyCode } from "asana/web/util/event_helpers/index";
export interface GlobalKeyboardShortcutProps extends ShortcutConfig {
}
export const useGlobalKeyboardShortcut = (config: ShortcutConfig, shouldRegister = true): void => {
    const keyboardShortcutManager = React.useContext(KeyboardShortcutManager.Context);
    React.useEffect(() => {
        const shortcut = shouldRegister ? keyboardShortcutManager?.registerShortcut(config) : null;
        return () => shortcut?.release();
    });
};
export const GlobalKeyboardShortcut: React.FC<GlobalKeyboardShortcutProps> = pureComponent(props => {
    useGlobalKeyboardShortcut(props);
    return null;
});
GlobalKeyboardShortcut.displayName = "GlobalKeyboardShortcut";
