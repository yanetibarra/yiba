import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
export interface ColorPickerLayoutProps extends Omit<React.HTMLAttributes<HTMLFieldSetElement>, "children"> {
    className?: string;
    heading: React.ReactNode;
    cellGrid: React.ReactNode;
}
export const ColorPickerLayout: React.FC<ColorPickerLayoutProps> = ({ className, heading, cellGrid, }) => {
    return (<VStack as="fieldset" gap="spacing-8" className={withHighlightSol(cx(className, "ColorPickerLayout"), {
            type: "buildingBlock",
        })}>
            {heading}
            {cellGrid}
        </VStack>);
};
ColorPickerLayout.displayName = "ColorPickerLayout";
