import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { createPlaceholderIconDefs } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { CircleAvatarPlaceholderPresentation } from "asana/web/ui/avatar/presentation/circle_avatar_placeholder_presentation";
import { CalendarIcon } from "asana/web/ui/icons/calendar_icon";
import { CalendarMiniIcon } from "asana/web/ui/icons/calendar_mini_icon";
import { UserIcon } from "asana/web/ui/icons/user_icon";
import { UserMiniIcon } from "asana/web/ui/icons/user_mini_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const userIconDefs = createPlaceholderIconDefs(<UserMiniIcon />, <UserIcon />);
const calendarIconDefs = createPlaceholderIconDefs(<CalendarMiniIcon />, <CalendarIcon />);
examplesSuite({
    name: "CircleAvatarPlaceholderPresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Size scale", () => {
        const sizes = [
            "sizing-20",
            "sizing-24",
            "sizing-28",
            "sizing-36",
            "sizing-48",
        ] as const;
        sizes.forEach(size => {
            example(size, () => (<CircleAvatarPlaceholderPresentation size={size} iconDefs={userIconDefs}/>));
        });
    });
    suite("Custom icon", () => {
        example("calendar icon", () => (<CircleAvatarPlaceholderPresentation size="sizing-36" iconDefs={calendarIconDefs}/>));
    });
    suite("States", () => {
        example("default", () => (<CircleAvatarPlaceholderPresentation size="sizing-36" iconDefs={userIconDefs}/>));
        example("interactive (hover/active enabled)", () => (<CircleAvatarPlaceholderPresentation size="sizing-36" iconDefs={userIconDefs} isInteractive/>));
        example("disabled", () => (<CircleAvatarPlaceholderPresentation size="sizing-36" iconDefs={userIconDefs} isDisabled/>));
    });
});
