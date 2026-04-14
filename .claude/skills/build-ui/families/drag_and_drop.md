# Drag and drop · Stable
Allows clicking and holding on elements to group, move, or resize them

Documentation page: `asana2/luna-ui/apps/examples/design_system/contents/components/drag_and_drop_page.tsx`

## LinearSortableList
Our recommended pattern for drag and drop patterns that only leverage the vertical axis
Examples: `asana2/luna-ui/src/drag_drop/examples/linear_sortable_list_examples.tsx`
Component: `asana2/luna-ui/src/drag_drop/linear_sortable_list.tsx`

## SortableList
Our recommended pattern for drag and drop patterns that leverage either multidirectional movement or the horizontal axis
Examples: `asana2/luna-ui/src/drag_drop/examples/sortable_list_examples.tsx`
Component: `asana2/luna-ui/src/drag_drop/sortable_list.tsx`

## DraggableCard
A draggable interactive card
Examples: `asana2/asana/web/ui/card/examples/draggable_card_examples.tsx`
Component: `asana2/asana/web/ui/card/draggable_card.tsx`

## ResizeSlider
A draggable slider for resizing elements
Examples: `asana2/asana/web/ui/drag_drop/resize_slider/resize_slider_examples.tsx`
Component: `asana2/asana/web/ui/drag_drop/resize_slider/resize_slider.tsx`

## DragHandle
A common visual element that associates the drag capability with its corresponding element
Examples: `asana2/luna-ui/src/drag_drop/examples/drag_handle_examples.tsx`
Component: `asana2/luna-ui/src/drag_drop/drag_handle.tsx`

## LinearSortableListDragPreview
Leverage this system component to display a consistent preview experience for the drag element while it's being dragged.
Examples: `asana2/luna-ui/src/drag_drop/linear_sortable_list_drag_preview_examples.tsx`
Component: `asana2/luna-ui/src/drag_drop/linear_sortable_list_drag_preview.tsx`

## LinearSortableListVerticalDropTarget
Leverage this drop target for custom vertical-movement implementations where we need to indicate drag element placement during the drag operation.
Examples: `asana2/luna-ui/src/drag_drop/linear_sortable_list_vertical_drop_target_examples.tsx`
Component: `asana2/luna-ui/src/drag_drop/linear_sortable_list_vertical_drop_target.tsx`

## ThemeableDraggableCardPresentation
Leverage this presentation component in case you want to build your own version of the DraggableCard.
Examples: `asana2/asana/web/ui/card/examples/themeable_draggable_card_presentation_examples.tsx`
Component: `asana2/asana/web/ui/card/internal/themeable_draggable_card_presentation.tsx`
