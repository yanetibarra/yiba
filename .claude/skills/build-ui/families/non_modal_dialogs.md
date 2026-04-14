# Non-modal dialogs · Stable
Communicate a separate task to the user without blocking the main page

Documentation page: `asana2/luna-ui/apps/examples/design_system/contents/components/non_modal_dialogs_page.tsx`

## DialogAnchor
A component that connects a dialog to an anchor component (such as a button)
Examples: `asana2/asana/web/ui/non_modal_dialog/examples/dialog_anchor_examples.tsx`
Component: `asana2/asana/web/ui/non_modal_dialog/dialog_anchor.tsx`

## ControlledDialogAnchor
Similar to DialogAnchor. Use this instead when you need custom control over when or how a dialog should open
Examples: `asana2/asana/web/ui/non_modal_dialog/examples/controlled_dialog_anchor_examples.tsx`
Component: `asana2/asana/web/ui/non_modal_dialog/controlled_dialog_anchor.tsx`

## NonModalDialog
A styleless, accessible container element for a dialog
Examples: `asana2/asana/web/ui/non_modal_dialog/examples/non_modal_dialog_examples.tsx`
Component: `asana2/asana/web/ui/non_modal_dialog/non_modal_dialog.tsx`

## LayerBoxStructure
A visual-only component that styles your dialog with a simple box
Examples: `asana2/asana/web/ui/layer_core/examples/layer_box_structure_examples.tsx`
Component: `asana2/asana/web/ui/layer_core/layer_box_structure.tsx`

## PopoverStructure
A visual-only component that styles your dialog with a box and a caret
Examples: `asana2/asana/web/ui/non_modal_dialog/popover_structure_examples.tsx`
Component: `asana2/asana/web/ui/non_modal_dialog/popover_structure.tsx`

## ScrollableDialog
Composes a NonModalDialog with a LayerBoxStructure and a Scrollable to provide a convenient way to display long content
Examples: `asana2/asana/web/ui/non_modal_dialog/examples/scrollable_dialog_examples.tsx`
Component: `asana2/asana/web/ui/non_modal_dialog/scrollable_dialog.tsx`
