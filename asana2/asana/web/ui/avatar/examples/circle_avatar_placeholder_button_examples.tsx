import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CircleAvatarPlaceholderButton } from "asana/web/ui/avatar/circle_avatar_placeholder_button";
import { allPlaceholderAvatarSizes, createPlaceholderIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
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
    name: "CircleAvatarPlaceholderButton",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    suite("Sizes", () => {
        allPlaceholderAvatarSizes.forEach(size => {
            example(size, () => (<CircleAvatarPlaceholderButton size={size} iconDefs={userIconDefs} aria-label="Assign user" services={t.services}/>));
        });
    });
    suite("States", () => {
        example("default", () => (<CircleAvatarPlaceholderButton size="sizing-36" iconDefs={userIconDefs} aria-label="Assign user" services={t.services}/>));
        example("disabled", () => (<CircleAvatarPlaceholderButton size="sizing-36" iconDefs={userIconDefs} isDisabled aria-label="Assign user" services={t.services}/>));
    });
    suite("Custom icon", () => {
        example("calendar icon", () => (<CircleAvatarPlaceholderButton size="sizing-36" iconDefs={calendarIconDefs} aria-label="Pick date" services={t.services}/>));
    });
});
