import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ExclamationMarkCircleMiniIcon } from "asana/web/ui/icons/exclamation_mark_circle_mini_icon";
import { Side } from "asana/web/ui/layer_core/layer_anchor";
import { type InfoToggleTipProps, InfoToggleTip, } from "asana/web/ui/tooltip/toggle_tip/info_toggle_tip";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "InfoToggleTip",
    category: "Sol toggletips",
}, s => s.install(uiServiceSet), t => {
    const render = (props: Partial<InfoToggleTipProps> = {}) => {
        const label = props.tooltipText ?? "You're not a member of this private team";
        return <InfoToggleTip tooltipText={label} services={t.services} {...props}/>;
    };
    example("Basic InfoToggleTip", () => {
        return render();
    });
    example("Basic InfoToggleTip, placed Right", () => {
        return render({ side: Side.Right });
    });
    example("Basic InfoToggleTip, placed Left", () => {
        return render({ side: Side.Left });
    });
    example("InfoToggleTip with longer text", () => {
        return render({
            tooltipText: "Limited access members have restricted access to your workspace and can only see what you've specifically shared with them.",
        });
    });
    example("For design consistency it's not recommended to change to a different icon", () => {
        return render({
            icon: <ExclamationMarkCircleMiniIcon />,
            tooltipText: "Warning you about something!",
        });
    });
});
