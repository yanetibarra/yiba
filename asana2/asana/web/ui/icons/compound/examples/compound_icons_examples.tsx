import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ApprovedApprovalCompoundIcon } from "asana/web/ui/icons/compound/approved_approval_compound_icon";
import { AsanaGovCompoundIcon } from "asana/web/ui/icons/compound/asana_gov_compound_icon";
import { BellNotificationCompoundIcon } from "asana/web/ui/icons/compound/bell_notification_compound_icon";
import { ChangesRequestedApprovalCompoundIcon } from "asana/web/ui/icons/compound/changes_requested_approval_compound_icon";
import { DoNotDisturbCompoundIcon } from "asana/web/ui/icons/compound/do_not_disturb_compound_icon";
import { MilestoneCompletionCompoundIcon } from "asana/web/ui/icons/compound/milestone_completion_compound_icon";
import { PendingApprovalCompoundIcon } from "asana/web/ui/icons/compound/pending_approval_compound_icon";
import { RejectedApprovalCompoundIcon } from "asana/web/ui/icons/compound/rejected_approval_compound_icon";
import { StopCompoundIcon } from "asana/web/ui/icons/compound/stop_compound_icon";
import { TaskCompletionCompoundIcon } from "asana/web/ui/icons/compound/task_completion_compound_icon";
import { XCircleCompoundIcon } from "asana/web/ui/icons/compound/x_circle_compound_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
const compoundIcons = {
    ApprovedApprovalCompoundIcon,
    AsanaGovCompoundIcon,
    BellNotificationCompoundIcon,
    ChangesRequestedApprovalCompoundIcon,
    DoNotDisturbCompoundIcon,
    MilestoneCompletionCompoundIcon,
    PendingApprovalCompoundIcon,
    RejectedApprovalCompoundIcon,
    TaskCompletionCompoundIcon,
    StopCompoundIcon,
    XCircleCompoundIcon,
};
examplesSuite({
    name: "CompoundIcons",
    ownership: "Sol",
    status: "Stable",
    a11yStatus: "Accessible",
    category: "Sol icons",
    aorUrl: "https://app.asana.com/0/77076599077/1165629090866902",
}, s => s.install(uiServiceSet), t => {
    const className = "CompoundIconExamples-compoundIcon";
    function render(iconName: string, props: {}) {
        const Icon = (compoundIcons as any)[iconName];
        return <Icon {...props} services={t.services}/>;
    }
    const sortedIconNames = Object.keys(compoundIcons).sort();
    sortedIconNames.forEach((iconName: string) => {
        example(`${iconName}, xsmall`, () => {
            return render(iconName, {
                className,
                size: "xsmall",
                ariaLabel: `aria label for ${iconName}`,
            });
        });
        example(`${iconName}, small`, () => {
            return render(iconName, {
                className,
                size: "small",
                ariaLabel: `aria label for ${iconName}`,
            });
        });
        example(`${iconName}, medium`, () => {
            return render(iconName, {
                className,
                size: "medium",
                ariaLabel: `aria label for ${iconName}`,
            });
        });
        example(`${iconName}, large`, () => {
            return render(iconName, {
                className,
                size: "large",
                ariaLabel: `aria label for ${iconName}`,
            });
        });
    });
});
