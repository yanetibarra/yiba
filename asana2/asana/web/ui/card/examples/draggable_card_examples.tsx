import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type DraggableCardProps, DraggableCard } from "asana/web/ui/card/draggable_card";
import type * as DragDropHelpers from "asana/web/util/drag_drop_helpers/drag_drop_helpers";
import { example, suite, beforeEach } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
import * as ReactDnd from "react-dnd";
const renderPlaceholder = () => (<div className="DraggableCardExamples-exampleContent">Draggable card</div>);
let dragSourceSpec: ReactDnd.DragSourceSpec<DraggableCardProps, any, any>;
const collect = (connect: ReactDnd.DragSourceConnector, monitor: ReactDnd.DragSourceMonitor) => {
    return {
        connectDragPreview: connect.dragPreview(),
        connectDragSource: connect.dragSource(),
        isDragging: monitor.isDragging(),
    };
};
let Component: DragDropHelpers.WrappedDragSource<typeof DraggableCard>;
let render: (props: Partial<DraggableCardProps>) => React.ReactElement<{}, any>;
examplesSuite({
    name: "DraggableCard",
    category: "Sol cards",
}, s => s.install(uiServiceSet), t => {
    beforeEach(() => {
        render = (props: Partial<DraggableCardProps>) => (<Component services={t.services} isDropZone={false} isSelected={false} isDragPreview={false} {...props}>
                    {renderPlaceholder()}
                </Component>);
        dragSourceSpec = ((): ReactDnd.DragSourceSpec<DraggableCardProps> => {
            return {
                beginDrag(): DragDropHelpers.DraggedItemWrapper<string> {
                    return {
                        item: "test",
                        preview: () => (<DraggableCard isDragPreview isDropZone={false} isSelected={false} services={t.services}>
                                    {renderPlaceholder()}
                                </DraggableCard>),
                        previewOffset: "source",
                    };
                },
                canDrag(props: DraggableCardProps) {
                    return !props.isDisabled && !props.isDropZone;
                },
            };
        })();
        Component = ReactDnd.DragSource("card", dragSourceSpec, collect)(DraggableCard);
    });
    const defineExamples = (props: Partial<DraggableCardProps>) => {
        example("default", () => {
            return render({
                ...props,
            });
        });
        example("disabled", () => {
            return render({
                ...props,
                isDisabled: true,
            });
        });
        example("drag preview", () => {
            return render({
                ...props,
                isDragPreview: true,
            });
        });
        example("dragging", () => {
            return render({
                ...props,
                isDragging: true,
            });
        });
        example("drop target", () => {
            return render({
                ...props,
                isDropZone: true,
            });
        });
    };
    suite("not selected", () => {
        defineExamples({
            isSelected: false,
        });
    });
    suite("not selected - with custom theme", () => {
        defineExamples({
            isSelected: false,
            className: "DraggableCardExamples-customTheme",
        });
    });
    suite("selected", () => {
        defineExamples({
            isSelected: true,
        });
    });
});
