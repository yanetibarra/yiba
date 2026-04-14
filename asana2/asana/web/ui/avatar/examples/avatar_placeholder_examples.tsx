import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AvatarButton } from "asana/web/ui/avatar/avatar_button";
import { AvatarPlaceholderSize, AvatarPlaceholder } from "asana/web/ui/avatar/avatar_placeholder";
import { CalendarMiniIcon } from "asana/web/ui/icons/mini_icons";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "AvatarPlaceholder",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    example("xsmall", () => {
        return <AvatarPlaceholder size={AvatarPlaceholderSize.XSmall} services={t.services}/>;
    });
    example("small", () => {
        return <AvatarPlaceholder size={AvatarPlaceholderSize.Small} services={t.services}/>;
    });
    example("small, with a custom icon", () => {
        return (<AvatarPlaceholder icon={<CalendarMiniIcon />} size={AvatarPlaceholderSize.Small} services={t.services}/>);
    });
    example("medium", () => {
        return <AvatarPlaceholder size={AvatarPlaceholderSize.Medium} services={t.services}/>;
    });
    example("large", () => {
        return <AvatarPlaceholder size={AvatarPlaceholderSize.Large} services={t.services}/>;
    });
    example("xlarge", () => {
        return <AvatarPlaceholder size={AvatarPlaceholderSize.XLarge} services={t.services}/>;
    });
    example("huge", () => {
        return <AvatarPlaceholder size={AvatarPlaceholderSize.Huge} services={t.services}/>;
    });
    example("mega", () => {
        return <AvatarPlaceholder size={AvatarPlaceholderSize.Mega} services={t.services}/>;
    });
    example("xmega", () => {
        return <AvatarPlaceholder size={AvatarPlaceholderSize.XMega} services={t.services}/>;
    });
    example("in an AvatarButton", () => {
        return (<AvatarButton aria-label="Do something" avatar={<AvatarPlaceholder size={AvatarPlaceholderSize.XLarge} services={t.services}/>} services={t.services}/>);
    });
});
