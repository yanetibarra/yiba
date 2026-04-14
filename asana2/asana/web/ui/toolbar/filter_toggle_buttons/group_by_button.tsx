import { GroupByMiniIcon } from "asana/web/ui/icons/group_by_mini_icon";
import { FilterTrain, type FilterTrainProps, } from "asana/web/ui/toolbar/filter_toggle_buttons/filter_train";
import { forwardRef } from "react";
export type GroupByButtonProps = Omit<FilterTrainProps, "icon" | "children"> & {
    count: number;
};
export const GroupByButton: React.ForwardRefComponent<HTMLDivElement, GroupByButtonProps> = forwardRef<HTMLDivElement, GroupByButtonProps>(({ count = 0, services, ...props }, ref) => {
    const { tx } = services.localization;
    const label = count > 0 ? tx("Groups: {count}", { count }) : tx("Group [verb]");
    return (<FilterTrain {...props} ref={ref} icon={<GroupByMiniIcon />} services={services} clearAriaLabel={tx("Clear group")}>
                {label}
            </FilterTrain>);
});
GroupByButton.displayName = "GroupByButton";
