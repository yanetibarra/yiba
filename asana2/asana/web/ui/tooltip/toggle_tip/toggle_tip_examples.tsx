import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { type ToggleTipProps, ToggleTip } from "asana/web/ui/tooltip/toggle_tip/toggle_tip";
import { TooltipKeyboardShortcutLayout } from "asana/web/ui/tooltip/tooltip_keyboard_shortcut_layout/tooltip_keyboard_shortcut_layout";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ToggleTip",
    category: "Sol toggletips",
}, s => s.install(uiServiceSet), t => {
    const render = (props: Partial<ToggleTipProps> = {}) => {
        return (<ToggleTip>
                    {props.children ?? "You're not a member of this private team"}
                </ToggleTip>);
    };
    example("Basic ToggleTip", () => {
        return render();
    });
    example("ToggleTip with longer text", () => {
        return render({
            children: "Limited access members have restricted access to your workspace and can only see what you've specifically shared with them.",
        });
    });
    example("ToggleTip with custom contents", () => {
        return render({
            children: (<TooltipKeyboardShortcutLayout primaryChildren="Full screen" keyboardShortcutLabel={<KeyboardShortcutLabel shortcutKey="X" hasTabKey size="small" theme="dark" services={t.services}/>}/>),
        });
    });
});
