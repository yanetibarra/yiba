import { MenuItem, type MenuItemProps } from "asana/web/ui/menus/menu_item/menu_item";
import { withErrorBoundary } from "asana/web/ui/util/error_boundary/with_error_boundary";
export const MenuItemWithErrorBoundary: React.FC<Omit<React.PropsWithChildren<MenuItemProps>, "ref"> & React.RefAttributes<HTMLDivElement>> = withErrorBoundary(MenuItem, {
    errorNotificationParams: {
        subscriberTaskIds: ["1208662729911902"],
    },
});
MenuItemWithErrorBoundary.displayName = "MenuItemWithErrorBoundary";
