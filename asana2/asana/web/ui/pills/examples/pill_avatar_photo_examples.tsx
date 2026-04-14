import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PillAvatarPhoto, type PillAvatarPhotoProps, } from "asana/web/ui/pills/pill_avatar_photo/pill_avatar_photo";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PillAvatarPhoto",
    category: "Sol pills",
}, s => s.install(uiServiceSet), t => {
    const render = (props?: Partial<PillAvatarPhotoProps>) => {
        return <PillAvatarPhoto size="medium" services={t.services} {...props}/>;
    };
    const generateExamples = (label: string, props?: Omit<Partial<PillAvatarPhotoProps>, "size">) => {
        example(`small, ${label}`, () => {
            return render({
                ...props,
                size: "small",
            });
        });
        example(`medium, ${label}`, () => {
            return render({
                ...props,
                size: "medium",
            });
        });
    };
    suite("with initials", () => {
        generateExamples("with initials", {
            initials: "AB",
        });
        [1, 2, 3, 4, 5, 6].forEach(colorIndex => {
            generateExamples(`with initials and color (index: ${colorIndex})`, {
                initials: "AB",
                colorIndex,
            });
        });
    });
    suite("with photo", () => {
        generateExamples("photo url", {
            photoUrl: "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg",
        });
    });
    suite("with special feature: ai ", () => {
        generateExamples("with initials (transparent bg)", {
            specialFeature: "ai",
            initials: "AI",
        });
        generateExamples("with photo", {
            specialFeature: "ai",
            photoUrl: "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg",
        });
    });
});
