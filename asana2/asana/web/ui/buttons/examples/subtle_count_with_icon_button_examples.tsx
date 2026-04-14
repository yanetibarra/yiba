import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type SubtleCountWithIconButtonSize, SubtleCountWithIconButton, } from "asana/web/ui/buttons/subtle_count_with_icon_button";
import { AutomationMiniIcon } from "asana/web/ui/icons/automation_mini_icon";
import { CommentIcon } from "asana/web/ui/icons/comment_icon";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SubtleCountWithIconButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    const sizes: SubtleCountWithIconButtonSize[] = ["small", "medium", "large"];
    const ariaLabel = "Show comments";
    sizes.forEach(size => {
        if (size === "small") {
            example(`${size}, mini icon, no count, with tooltip`, () => {
                return (<TooltipAnchor type="label" services={t.services} layer={<Tooltip services={t.services}>{ariaLabel}</Tooltip>}>
                            <SubtleCountWithIconButton count={0} icon={<AutomationMiniIcon />} iconType="mini" aria-label={ariaLabel} size={size} services={t.services}/>
                        </TooltipAnchor>);
            });
            example(`${size}, mini icon, with count, with tooltip`, () => {
                return (<TooltipAnchor type="label" services={t.services} layer={<Tooltip services={t.services}>{ariaLabel}</Tooltip>}>
                            <SubtleCountWithIconButton count={12} icon={<AutomationMiniIcon />} iconType="mini" aria-label={ariaLabel} size={size} services={t.services}/>
                        </TooltipAnchor>);
            });
            example(`${size}, mini icon, icon position left, with count, with tooltip`, () => {
                return (<TooltipAnchor type="label" services={t.services} layer={<Tooltip services={t.services}>{ariaLabel}</Tooltip>}>
                            <SubtleCountWithIconButton count={12} icon={<AutomationMiniIcon />} iconPosition="left" iconType="mini" aria-label={ariaLabel} size={size} services={t.services}/>
                        </TooltipAnchor>);
            });
        }
        if (size !== "small") {
            example(`${size}, regular icon, no count`, () => {
                return (<SubtleCountWithIconButton count={0} icon={<CommentIcon />} iconType="regular" aria-label={ariaLabel} size={size} services={t.services}/>);
            });
            example(`${size}, regular icon, with count`, () => {
                return (<SubtleCountWithIconButton count={12} icon={<CommentIcon />} iconType="regular" aria-label={ariaLabel} size={size} services={t.services}/>);
            });
            example(`${size}, regular icon, icon position left, with count`, () => {
                return (<SubtleCountWithIconButton count={12} icon={<CommentIcon />} iconPosition="left" iconType="regular" aria-label={ariaLabel} size={size} services={t.services}/>);
            });
        }
        example(`${size}, mini icon, no count`, () => {
            return (<SubtleCountWithIconButton count={0} icon={<AutomationMiniIcon />} iconType="mini" aria-label={ariaLabel} size={size} services={t.services}/>);
        });
        example(`${size}, mini icon, with count`, () => {
            return (<SubtleCountWithIconButton count={12} icon={<AutomationMiniIcon />} iconType="mini" aria-label={ariaLabel} size={size} services={t.services}/>);
        });
        example(`${size}, mini icon, icon position left, with count`, () => {
            return (<SubtleCountWithIconButton count={12} icon={<AutomationMiniIcon />} iconPosition="left" iconType="mini" aria-label={ariaLabel} size={size} services={t.services}/>);
        });
    });
});
