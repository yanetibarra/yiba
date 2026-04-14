import { LunaUiEvent } from "asana/web/services/logging/logging_service";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { FeatureStageIndicatorType, type FeatureStageIndicatorPresentationProps, FeatureStageIndicatorPresentation, } from "asana/web/ui/feature_stage_indicator/feature_stage_indicator_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "FeatureStageIndicatorPresentation",
    category: "Sol misc",
}, s => s.install(uiServiceSet), t => {
    const render = (props: Partial<FeatureStageIndicatorPresentationProps>) => {
        return (<FeatureStageIndicatorPresentation logEvent={{ ...new LunaUiEvent(), location: "TestLocation" }} type={null} services={t.services} {...props}/>);
    };
    const renderWithDarkBackground = (props: Partial<FeatureStageIndicatorPresentationProps>) => {
        return (<div style={{ padding: "10px", backgroundColor: "#273240" }}>{render(props)}</div>);
    };
    example("new with both links", () => {
        return render({
            type: FeatureStageIndicatorType.New,
            chatUrl: "http://example.com",
            feedbackProps: {
                feedbackUrl: "http://example.com",
                showFeedbackPrompt: true,
            },
        });
    });
    example("new with custom type text", () => {
        return render({
            type: FeatureStageIndicatorType.New,
            typeText: "New hat",
            feedbackProps: {
                feedbackUrl: "http://example.com",
                showFeedbackPrompt: true,
            },
        });
    });
    example("beta with both links", () => {
        return render({
            type: FeatureStageIndicatorType.Beta,
            chatUrl: "http://example.com",
            feedbackProps: {
                feedbackUrl: "http://example.com",
                showFeedbackPrompt: true,
            },
        });
    });
    example("beta with feedback link", () => {
        return render({
            feedbackProps: {
                feedbackUrl: "http://example.com",
                showFeedbackPrompt: true,
            },
            type: FeatureStageIndicatorType.Beta,
        });
    });
    example("beta with custom type text", () => {
        return render({
            typeText: "Dark mode beta",
            feedbackProps: {
                feedbackUrl: "http://example.com",
                showFeedbackPrompt: true,
            },
            type: FeatureStageIndicatorType.Beta,
        });
    });
    example("beta with chat link", () => {
        return render({
            chatUrl: "http://example.com",
            type: FeatureStageIndicatorType.Beta,
        });
    });
    example("beta without links", () => {
        return render({ type: FeatureStageIndicatorType.Beta });
    });
    example("alpha with both links", () => {
        return render({
            type: FeatureStageIndicatorType.Alpha,
            chatUrl: "http://example.com",
            feedbackProps: {
                feedbackUrl: "http://example.com",
                showFeedbackPrompt: true,
            },
        });
    });
    example("alpha with custom type text", () => {
        return render({
            typeText: "Task list alpha",
            type: FeatureStageIndicatorType.Alpha,
            chatUrl: "http://example.com",
            feedbackProps: {
                feedbackUrl: "http://example.com",
                showFeedbackPrompt: true,
            },
        });
    });
    example("coming soon", () => {
        return render({
            type: FeatureStageIndicatorType.ComingSoon,
        });
    });
    example("no type with feedback link", () => {
        return render({
            type: null,
            feedbackProps: {
                feedbackUrl: "http://example.com",
                showFeedbackPrompt: true,
            },
        });
    });
    example("custom feedback link text", () => {
        return render({
            type: FeatureStageIndicatorType.New,
            feedbackProps: {
                feedbackUrl: "http://example.com",
                feedbackLinkText: "Send feedback for <custom feature>",
                showFeedbackPrompt: true,
            },
        });
    });
    example("inverse alpha with feedback link", () => {
        return renderWithDarkBackground({
            type: FeatureStageIndicatorType.Alpha,
            feedbackProps: {
                feedbackUrl: "http://example.com",
                showFeedbackPrompt: true,
            },
            isInverse: true,
        });
    });
    example("inverse beta with feedback link", () => {
        return renderWithDarkBackground({
            type: FeatureStageIndicatorType.Beta,
            feedbackProps: {
                feedbackUrl: "http://example.com",
                showFeedbackPrompt: true,
            },
            isInverse: true,
        });
    });
    example("inverse no type with feedback link", () => {
        return renderWithDarkBackground({
            type: null,
            feedbackProps: {
                feedbackUrl: "http://example.com",
                showFeedbackPrompt: true,
            },
            isInverse: true,
        });
    });
});
