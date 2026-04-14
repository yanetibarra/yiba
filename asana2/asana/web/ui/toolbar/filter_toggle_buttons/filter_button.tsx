import { FilterMiniIcon } from "asana/web/ui/icons/filter_mini_icon";
import { FilterTrain, type FilterTrainProps, } from "asana/web/ui/toolbar/filter_toggle_buttons/filter_train";
import { forwardRef } from "react";
export type FilterButtonProps = Omit<FilterTrainProps, "icon" | "children"> & {
    countOrLabel: number | string;
};
export const FilterButton: React.ForwardRefComponent<HTMLDivElement, FilterButtonProps> = forwardRef<HTMLDivElement, FilterButtonProps>(({ countOrLabel = 0, services, ...props }, ref) => {
    const { tx } = services.localization;
    let label = tx("Filter [verb]");
    if (typeof countOrLabel === "string") {
        label = tx("Filter: {filter}", { filter: countOrLabel });
    }
    else if (countOrLabel > 0) {
        label = tx("Filters: {count}", { count: countOrLabel });
    }
    return (<FilterTrain {...props} ref={ref} icon={<FilterMiniIcon />} services={services} clearAriaLabel={tx("Clear filters")}>
                    {label}
                </FilterTrain>);
});
FilterButton.displayName = "FilterButton";
