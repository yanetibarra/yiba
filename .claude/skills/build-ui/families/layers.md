# Layers · Stable
Overlays content on top of other content

Documentation page: `asana2/luna-ui/apps/examples/design_system/contents/components/layers_page.tsx`

## LayerAnchor
Shows and hides a layer based on the isLayerVisible prop. Good for when the consumer of this component wants to control when to show or hide a layer.
Examples: `asana2/asana/web/ui/layer_core/examples/layer_anchor_examples.tsx`
Component: `asana2/asana/web/ui/layer_core/layer_anchor.tsx`

## PollingLayerAnchor
When the layer is open, polls the anchor for changes in position and adjusts the position of the layer to follow. Generally used for long-lived layers (e.g. Coachmarks which should not dismiss when the user clicks outside of them).
Examples: `asana2/asana/web/ui/layer_core/examples/polling_layer_anchor_examples.tsx`
Component: `asana2/asana/web/ui/layer_core/polling_layer_anchor.tsx`

## InaccessibleHoverAnchor
Examples: `asana2/asana/web/ui/layer_core/examples/inaccessible_hover_anchor_examples.tsx`
Component: `asana2/asana/web/ui/layer_core/inaccessible_hover_anchor.tsx`

## MousePersistedHoverAnchor
Similar to InaccessibleHoverAnchor, with the added functionality of keeping the layer shown if the user is hovering over the layer itself.
Examples: `asana2/asana/web/ui/layer_core/examples/mouse_persisted_hover_anchor_examples.tsx`
Component: `asana2/asana/web/ui/layer_core/mouse_persisted_hover_anchor.tsx`
