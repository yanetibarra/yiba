import cx from "asana/web/ui/util/class_names";
export interface HighlightSolOptions {
    type: "core" | "buildingBlock" | "deprecated";
}
export const withHighlightSol = (className = "", { type }: HighlightSolOptions = { type: "core" }): string => {
    return cx(className, {
        "HighlightSol": !className.includes("HighlightSol"),
        [`HighlightSol--${type}`]: !className.includes(`HighlightSol--${type}`),
    });
};
