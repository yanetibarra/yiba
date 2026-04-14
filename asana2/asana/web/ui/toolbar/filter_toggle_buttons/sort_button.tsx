import { SortMiniIcon } from "asana/web/ui/icons/sort_mini_icon";
import { FilterTrain, type FilterTrainProps, } from "asana/web/ui/toolbar/filter_toggle_buttons/filter_train";
import { forwardRef } from "react";
export type SortButtonProps = Omit<FilterTrainProps, "icon" | "children"> & {
    countOrLabel: number | string;
};
export const SortButton: React.ForwardRefComponent<HTMLDivElement, SortButtonProps> = forwardRef<HTMLDivElement, SortButtonProps>(({ countOrLabel = 0, services, ...props }, ref) => {
    const { tx } = services.localization;
    let label = tx("Sort [verb]");
    if (typeof countOrLabel === "string") {
        label = tx("Sort: {sort}", { sort: countOrLabel });
    }
    else if (countOrLabel > 0) {
        label = tx("Sorts: {count}", { count: countOrLabel });
    }
    return (<FilterTrain {...props} ref={ref} icon={<SortMiniIcon />} services={services} clearAriaLabel={tx("Clear sort")}>
            {label}
        </FilterTrain>);
});
SortButton.displayName = "SortButton";
