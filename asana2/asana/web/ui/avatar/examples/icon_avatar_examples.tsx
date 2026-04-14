import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { IconAvatarSize, IconAvatarColorScheme, IconAvatar } from "asana/web/ui/avatar/icon_avatar";
import { AutomationFillIcon } from "asana/web/ui/icons/automation_fill_icon";
import { CalendarIcon } from "asana/web/ui/icons/calendar_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "IconAvatar",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    function render({ size }: {
        size: IconAvatarSize;
    }) {
        const icon = <CalendarIcon />;
        return (<IconAvatar icon={icon} colorScheme={IconAvatarColorScheme.Grayscale} size={size}/>);
    }
    suite("Sizing", () => {
        example("XSmall IconAvatar", () => {
            return render({ size: IconAvatarSize.XSmall });
        });
        example("Small IconAvatar", () => {
            return render({ size: IconAvatarSize.Small });
        });
        example("Medium IconAvatar", () => {
            return render({ size: IconAvatarSize.Medium });
        });
        example("Large IconAvatar", () => {
            return render({ size: IconAvatarSize.Large });
        });
        example("XLarge IconAvatar - Calendar", () => {
            return render({ size: IconAvatarSize.XLarge });
        });
    });
    suite("Colors", () => {
        example("XLarge Calendar Avatar", () => {
            return render({ size: IconAvatarSize.XLarge });
        });
        example("XLarge Automation Avatar", () => {
            const icon = <AutomationFillIcon />;
            return (<IconAvatar icon={icon} colorScheme={IconAvatarColorScheme.Gold} size={IconAvatarSize.XLarge}/>);
        });
        example("Color scheme weak", () => {
            const icon = <CalendarIcon />;
            return (<IconAvatar icon={icon} colorScheme={IconAvatarColorScheme.Weak} size={IconAvatarSize.Small}/>);
        });
        example("Color scheme warning", () => {
            const icon = <CalendarIcon />;
            return (<IconAvatar icon={icon} colorScheme={IconAvatarColorScheme.Warning} size={IconAvatarSize.Small}/>);
        });
        example("Color scheme disabled", () => {
            const icon = <CalendarIcon />;
            return (<IconAvatar icon={icon} colorScheme={IconAvatarColorScheme.Disabled} size={IconAvatarSize.Small}/>);
        });
    });
});
