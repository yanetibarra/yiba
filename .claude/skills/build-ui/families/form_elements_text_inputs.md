# Text inputs · Stable
Allow users to enter single-line text data

Documentation page: `asana2/luna-ui/apps/examples/design_system/contents/components/form_elements/text_inputs_page.tsx`

## TextInput
Use when no validation is necessary, or to build custom validation not supported by ValidatedInput.
Examples: `asana2/asana/web/ui/forms/text_input/examples/text_input_examples.tsx`
Component: `asana2/asana/web/ui/forms/text_input/text_input.tsx`

## ValidatedInput
Wraps an input and a helper or error message
Examples: `asana2/asana/web/ui/forms/text_input/validated_input_examples.tsx`
Component: `asana2/asana/web/ui/forms/text_input/validated_input.tsx`

## TextInputIconContainer
Supports displaying small contents like icons on the right and/or left sides of inputs
Examples: `asana2/asana/web/ui/forms/text_input/examples/text_input_icon_container_examples.tsx`
Component: `asana2/asana/web/ui/forms/text_input/text_input_icon_container.tsx`

## DynamicTextInput
Makes editable text inputs less noticeable by revealing an outline on hover or focus. Also used in containers that already have a border, like a spreadsheet cell.
Examples: `asana2/asana/web/ui/forms/text_input/examples/dynamic_text_input_examples.tsx`
Component: `asana2/asana/web/ui/forms/text_input/dynamic_text_input.tsx`

## FormRowLayout
A layout component that provides consistent spacing between labels and form elements like text inputs
Examples: `asana2/asana/web/ui/forms/examples/form_row_layout_examples.tsx`
Component: `asana2/asana/web/ui/forms/form_row_layout.tsx`

## Label
A visible label that should be associated with a text input to make it accessible
Examples: `asana2/asana/web/ui/forms/label/label_examples.tsx`
Component: `asana2/asana/web/ui/forms/label/label.tsx`

## ErrorText
Explains how to resolve an error with a text input
Examples: `asana2/asana/web/ui/forms/examples/error_text_examples.tsx`
Component: `asana2/asana/web/ui/forms/error_text.tsx`

## HelperText
An optional way to explain a text input in more detail than label alone
Examples: `asana2/asana/web/ui/forms/examples/helper_text_examples.tsx`
Component: `asana2/asana/web/ui/forms/helper_text.tsx`

## ValidatedInputPattern
uses HelperTextLayout with validation hooks to reveal errors only after initial interaction
Examples: `asana2/asana/web/ui/forms/text_input/examples/validated_input_pattern_examples.tsx`
Component: _not found_

## DebouncedInputPattern
shows a 500ms debounce that commits values asynchronously and surfaces pending status
Examples: `asana2/asana/web/ui/forms/text_input/examples/debounced_input_pattern_examples.tsx`
Component: _not found_
