import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { InfoIcon } from "asana/web/ui/icons/info_icon";
import { StarIcon } from "asana/web/ui/icons/star_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { LinkMenuItem } from "asana/web/ui/menus/menu_item/link_menu_item";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LinkMenuItem",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("renders", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <LinkMenuItem href="https://www.asana.com/" openInNewWindow services={services} parentFileName="link_menu_item_examples.tsx">
                        Teamwork without email
                    </LinkMenuItem>
                </Menu>);
    });
    example("renders with an icon on the left", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <LinkMenuItem leftIcon={<InfoIcon />} href="https://www.asana.com/" openInNewWindow services={services} parentFileName="link_menu_item_examples.tsx">
                        Privacy policy
                    </LinkMenuItem>
                </Menu>);
    });
    example("renders with a rightIcon", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <LinkMenuItem rightIcon={<InfoIcon />} href="https://www.asana.com/" openInNewWindow services={services} parentFileName="link_menu_item_examples.tsx">
                        Privacy policy
                    </LinkMenuItem>
                </Menu>);
    });
    example("renders with a description", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <LinkMenuItem description="Go here to learn more" href="https://www.asana.com/" openInNewWindow services={services} parentFileName="link_menu_item_examples.tsx">
                        Privacy policy
                    </LinkMenuItem>
                </Menu>);
    });
    example("renders with all optional content props", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <LinkMenuItem leftIcon={<StarIcon />} rightIcon={<InfoIcon />} description="Go here to learn more" href="https://www.asana.com/" openInNewWindow services={services} parentFileName="link_menu_item_examples.tsx">
                        Privacy policy
                    </LinkMenuItem>
                </Menu>);
    });
});
