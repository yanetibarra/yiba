import { type ThemeableDraggableCardPresentationProps, ThemeableDraggableCardPresentation, } from "asana/web/ui/card/internal/themeable_draggable_card_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ThemeableDraggableCardPresentation",
    category: "Sol cards",
}, s => s, t => {
    const render = (props?: Partial<ThemeableDraggableCardPresentationProps>) => {
        return (<ThemeableDraggableCardPresentation isDragPreview={false} isDisabled={false} isSelected={false} isDropZone={false} isDragging={false} isClickable={false} element={<div className="ThemeableDraggableCardPresentationExamples-content">
                            <span>Custom field</span>
                        </div>} {...props}/>);
    };
    const defineExamples = (props?: Partial<ThemeableDraggableCardPresentationProps>) => {
        example("default", () => {
            return render(props);
        });
        example("clickable", () => {
            return render({
                isClickable: true,
                ...props,
            });
        });
        example("disabled", () => {
            return render({
                isDisabled: true,
                ...props,
            });
        });
        example("drag preview", () => {
            return render({
                isDragPreview: true,
                ...props,
            });
        });
        example("dragging", () => {
            return render({
                isDragging: true,
                ...props,
            });
        });
        example("drop target", () => {
            return render({
                isDropZone: true,
                ...props,
            });
        });
    };
    suite("not selected", () => {
        defineExamples({ isSelected: false });
    });
    suite("selected", () => {
        defineExamples({ isSelected: true });
    });
    const customThemeElement = () => {
        return (<div className="ThemeableDraggableCardPresentationExamples-customThemeContent">
                    <span>Custom field</span>
                </div>);
    };
    suite("not selected, with a custom theme", () => {
        defineExamples({
            isSelected: false,
            element: customThemeElement(),
        });
    });
    suite("selected, with a custom theme", () => {
        defineExamples({
            isSelected: true,
            element: customThemeElement(),
        });
    });
});
