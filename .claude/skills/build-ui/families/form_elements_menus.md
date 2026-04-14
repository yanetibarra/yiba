# Menus · Engineering in progress
Allow users to pick from a set of actions in an overlay

Documentation page: `asana2/luna-ui/apps/examples/design_system/contents/components/form_elements/menus_page.tsx`

## MenuAnchor
The component that orchestrates the connection between the button and the menu dropdown
Examples: `asana2/asana/web/ui/menus/examples/menu_anchor_examples.tsx`
Component: `asana2/asana/web/ui/menus/util/menu_anchor.tsx`

## Menu
The parent component that will hold menu items composed as children
Examples: `asana2/asana/web/ui/menus/examples/menu_examples.tsx`
Component: `asana2/asana/web/ui/menus/menu/menu.tsx`

## PaginatedMenu
The parent component that will hold menu items composed as children, loading additional children as-needed on scroll
Examples: `asana2/asana/web/ui/menus/examples/paginated_menu_examples.tsx`
Component: `asana2/asana/web/ui/menus/menu/paginated_menu.tsx`

## MenuItem
An interactive menu item
Examples: `asana2/asana/web/ui/menus/examples/menu_item_examples.tsx`
Component: `asana2/asana/web/ui/menus/menu_item/menu_item.tsx`

## SubmenuItem
A menu item that opens a nested submenu on hover/highlight
Examples: `asana2/asana/web/ui/menus/examples/submenu_item_examples.tsx`
Component: `asana2/asana/web/ui/menus/menu_item/submenu_item.tsx`

## RadioMenuItem
A menu item that represents a radio item
Examples: `asana2/asana/web/ui/menus/examples/radio_menu_item_examples.tsx`
Component: `asana2/asana/web/ui/menus/menu_item/radio_menu_item.tsx`

## CheckboxMenuItem
A menu item that represents a checkbox item
Examples: `asana2/asana/web/ui/menus/examples/checkbox_menu_item_examples.tsx`
Component: `asana2/asana/web/ui/menus/menu_item/checkbox_menu_item.tsx`

## LinkMenuItem
A menu item that functions as a link
Examples: `asana2/asana/web/ui/menus/examples/link_menu_item_examples.tsx`
Component: `asana2/asana/web/ui/menus/menu_item/link_menu_item.tsx`

## LoadingPlaceholderMenuItem
A placeholder menu item to represent data that is still loading
Examples: `asana2/asana/web/ui/menus/examples/loading_placeholder_menu_item_examples.tsx`
Component: `asana2/asana/web/ui/menus/menu_item/loading_placeholder_menu_item.tsx`

## DangerMenuItem
A menu item that performs a dangerous or destructive action
Examples: `asana2/asana/web/ui/menus/examples/danger_menu_item_examples.tsx`
Component: `asana2/asana/web/ui/menus/menu_item/danger_menu_item.tsx`

## PremiumIconMenuItem
A menu item that performs an action that requires a higher-tiered paid subscription
Examples: `asana2/asana/web/ui/menus/examples/premium_icon_menu_item_examples.tsx`
Component: `asana2/asana/web/ui/menus/menu_item/premium_icon_menu_item.tsx`

## MenuHeader
A non-interactive item that displays as a header for a group of items
Examples: `asana2/asana/web/ui/menus/examples/menu_header_examples.tsx`
Component: `asana2/asana/web/ui/menus/util/menu_header.tsx`

## MenuSeparator
A visual-only separator for items. This element is not displayed for assistive technology users.
Examples: `asana2/asana/web/ui/menus/examples/menu_separator_examples.tsx`
Component: `asana2/asana/web/ui/menus/util/menu_separator.tsx`
