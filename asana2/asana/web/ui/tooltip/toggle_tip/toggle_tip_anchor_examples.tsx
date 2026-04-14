import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ShroudedIconButton } from "asana/web/ui/buttons/icon_buttons/shrouded_icon_button";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { TaskTemplateIcon } from "asana/web/ui/icons/task_template_icon";
import { TaskTemplateMiniIcon } from "asana/web/ui/icons/task_template_mini_icon";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { ToggleTip } from "asana/web/ui/tooltip/toggle_tip/toggle_tip";
import { ToggleTipAnchor } from "asana/web/ui/tooltip/toggle_tip/toggle_tip_anchor";
import { TooltipKeyboardShortcutLayout } from "asana/web/ui/tooltip/tooltip_keyboard_shortcut_layout/tooltip_keyboard_shortcut_layout";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ToggleTipAnchor",
    category: "Sol toggletips",
}, s => s.install(uiServiceSet), t => {
    example("ToggleTip on a small SubtleIconButton", () => {
        return (<ToggleTipAnchor layer={<ToggleTip>Toggletip message</ToggleTip>} services={t.services}>
                    <SubtleIconButton aria-label="Button label" icon={<TaskTemplateMiniIcon />} services={t.services} size="small"/>
                </ToggleTipAnchor>);
    });
    example("ToggleTip on a SubtleIconButton", () => {
        return (<ToggleTipAnchor layer={<ToggleTip>Toggletip message</ToggleTip>} services={t.services}>
                    <SubtleIconButton aria-label="Button label" icon={<TaskTemplateIcon />} services={t.services}/>
                </ToggleTipAnchor>);
    });
    example("ToggleTip on a ShroudedIconButton", () => {
        return (<ToggleTipAnchor layer={<ToggleTip>Toggletip message</ToggleTip>} services={t.services}>
                    <ShroudedIconButton aria-label="Button label" icon={<TaskTemplateIcon />} services={t.services}/>
                </ToggleTipAnchor>);
    });
    example("ToggleTip with custom contents", () => {
        return (<ToggleTipAnchor layer={<ToggleTip>
                            <TooltipKeyboardShortcutLayout primaryChildren="Full screen" keyboardShortcutLabel={<KeyboardShortcutLabel shortcutKey="X" hasTabKey size="small" theme="dark" services={t.services}/>}/>
                        </ToggleTip>} services={t.services}>
                    <SubtleIconButton aria-label="Button label" icon={<TaskTemplateMiniIcon />} services={t.services} size="small"/>
                </ToggleTipAnchor>);
    });
});
