import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipKeyboardShortcutLayout } from "asana/web/ui/tooltip/tooltip_keyboard_shortcut_layout/tooltip_keyboard_shortcut_layout";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "TooltipKeyboardShortcutLayout",
    category: "Sol tooltips",
}, s => s.install(uiServiceSet), t => {
    example("display mode: Inline", () => {
        return (<TooltipKeyboardShortcutLayout primaryChildren="Full screen" keyboardShortcutLabel={<KeyboardShortcutLabel shortcutKey="X" hasTabKey size="small" theme="dark" services={t.services}/>} keyboardShortcutDisplayMode="Inline"/>);
    });
    example("display mode: Block", () => {
        return (<TooltipKeyboardShortcutLayout primaryChildren="Full screen" keyboardShortcutLabel={<KeyboardShortcutLabel shortcutKey="X" hasTabKey size="small" theme="dark" services={t.services}/>} keyboardShortcutDisplayMode="Block"/>);
    });
    example("inside a tooltip", () => {
        return (<Tooltip services={t.services}>
                    <TooltipKeyboardShortcutLayout primaryChildren="Full screen" keyboardShortcutLabel={<KeyboardShortcutLabel shortcutKey="X" hasTabKey size="small" theme="dark" services={t.services}/>}/>
                </Tooltip>);
    });
});
