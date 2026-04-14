import { CircleAvatarPlaceholder } from "asana/web/ui/avatar/circle_avatar_placeholder";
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
    name: "CircleAvatarPlaceholder",
    category: "Sol avatars",
}, s => s, () => {
    suite("Sizes", () => {
        allPlaceholderAvatarSizes.forEach(size => {
            example(size, () => (<CircleAvatarPlaceholder size={size} iconDefs={userIconDefs}/>));
        });
    });
    suite("Custom icon", () => {
        example("calendar icon", () => (<CircleAvatarPlaceholder size="sizing-36" iconDefs={calendarIconDefs}/>));
    });
});
