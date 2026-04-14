import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { UserFillMiniIcon } from "asana/web/ui/icons/user_fill_mini_icon";
import { PillThemeablePresentation } from "asana/web/ui/pills/presentation/pill_themeable_presentation";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PillThemeablePresentation",
    category: "Sol pills",
}, s => s.install(uiServiceSet), t => {
    example("small", () => {
        return (<PillThemeablePresentation className="PillThemeablePresentationExamples-pill" size="small" services={t.services}>
                    Small pill
                </PillThemeablePresentation>);
    });
    example("small, with icon", () => {
        return (<PillThemeablePresentation className="PillThemeablePresentationExamples-pill" size="small" services={t.services}>
                    <UserFillMiniIcon />
                    <span>Small pill</span>
                </PillThemeablePresentation>);
    });
    example("small, with long text", () => {
        return (<div className="PillThemeablePresentationExamples-truncationContainer">
                    <PillThemeablePresentation className="PillThemeablePresentationExamples-pill" size="small" services={t.services}>
                        
                        Small pill with long text that should be truncated
                    </PillThemeablePresentation>
                </div>);
    });
    example("small, with long text and icon", () => {
        return (<div className="PillThemeablePresentationExamples-truncationContainer">
                    <PillThemeablePresentation className="PillThemeablePresentationExamples-pill" size="small" services={t.services}>
                        <UserFillMiniIcon />
                        
                        <InlineText overflow="truncate">
                            Small pill with long text that should be truncated
                        </InlineText>
                    </PillThemeablePresentation>
                </div>);
    });
    example("medium", () => {
        return (<PillThemeablePresentation className="PillThemeablePresentationExamples-pill" size="medium" services={t.services}>
                    Medium pill
                </PillThemeablePresentation>);
    });
    example("medium, with icon", () => {
        return (<PillThemeablePresentation className="PillThemeablePresentationExamples-pill" size="medium" services={t.services}>
                    <UserFillMiniIcon />
                    <span>Medium pill</span>
                </PillThemeablePresentation>);
    });
    example("with a simple theme", () => {
        return (<PillThemeablePresentation className="PillThemeablePresentationExamples-themedPill" size="small" services={t.services}>
                    <UserFillMiniIcon />
                    <span>Themed pill</span>
                </PillThemeablePresentation>);
    });
});
