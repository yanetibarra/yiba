import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface ColorPickerCellsLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    cells: React.ReactNode[];
}
export const ColorPickerCellsLayout: React.FC<ColorPickerCellsLayoutProps> = ({ className, cells, }) => {
    return (<VStack gap="spacing-4" className={withHighlightSol(className, {
            type: "buildingBlock",
        })}>
            <HStack gap="spacing-4">{cells.slice(0, cells.length / 2)}</HStack>
            <HStack gap="spacing-4">{cells.slice(cells.length / 2)}</HStack>
        </VStack>);
};
ColorPickerCellsLayout.displayName = "ColorPickerCellsLayout";
