import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AvatarPhotoSize, AvatarPhoto } from "asana/web/ui/avatar/avatar_photo";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "AvatarPhoto",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    const render = (props?: Partial<React.ComponentProps<typeof AvatarPhoto>>) => {
        return <AvatarPhoto size={AvatarPhotoSize.Medium} services={t.services} {...props}/>;
    };
    const generateSizeExamples = (props?: Omit<Partial<React.ComponentProps<typeof AvatarPhoto>>, "size">) => {
        return [
            {
                label: "xsmall",
                size: AvatarPhotoSize.XSmall,
            },
            {
                label: "small",
                size: AvatarPhotoSize.Small,
            },
            {
                label: "medium",
                size: AvatarPhotoSize.Medium,
            },
            {
                label: "large",
                size: AvatarPhotoSize.Large,
            },
            {
                label: "xlarge",
                size: AvatarPhotoSize.XLarge,
            },
            {
                label: "huge",
                size: AvatarPhotoSize.Huge,
            },
            {
                label: "mega",
                size: AvatarPhotoSize.Mega,
            },
            {
                label: "xmega",
                size: AvatarPhotoSize.XMega,
            },
        ].map(({ label, size }) => example(`${label}`, () => {
            return render({
                ...props,
                size,
            });
        }));
    };
    suite("with initials", () => {
        generateSizeExamples({
            initials: "AB",
        });
    });
    suite("with photo", () => {
        generateSizeExamples({
            photoUrl: "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg",
        });
    });
    suite("with photo and initials fallback", () => {
        generateSizeExamples({
            photoUrl: "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg",
            initials: "AB",
        });
    });
    suite("with color index", () => {
        [0, 1, 2, 3, 4, 5, 6, 7].forEach(colorIndex => {
            example(`color index: ${colorIndex}`, () => {
                return render({
                    initials: "AB",
                    colorIndex,
                });
            });
        });
    });
    suite("with special features", () => {
        example(`ai (requires scss mixins)`, () => {
            return render({
                specialFeature: "ai",
                initials: "AI",
                className: "AvatarPhotoExamples-aiAvatar",
            });
        });
    });
});
