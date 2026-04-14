import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AvatarButton } from "asana/web/ui/avatar/avatar_button";
import { AvatarSize, type AvatarProps, Avatar } from "luna-ui/src/components/avatar/avatar";
import { FragmentTestingGetRequest } from "luna-ui/src/components/avatar/generated/projection_get_request";
import { example, beforeEach, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Avatar",
    category: "Sol avatars",
}, s => s.install(serverAndDatastore).install(uiServiceSet), t => {
    const createDomainUser = ({ initials, photoUrl, isCurrentlyOoo, }: {
        initials?: string;
        photoUrl?: string;
        isCurrentlyOoo?: boolean;
    }) => {
        const domainUserId = t.data
            .factory("DomainUser")
            .withProperties({
            user: t.data.factory("User").create().id,
        })
            .withScvs({
            domainUserInitials: initials ?? "AB",
            domainUserProfilePhotoUrls: JSON.stringify({
                extraSmall: photoUrl,
                small: photoUrl,
                medium: photoUrl,
                large: photoUrl,
                extraLarge: photoUrl,
                huge: photoUrl,
            }),
            isCurrentlyOoo,
        })
            .create().id;
        return t.projectionFactory.projection(FragmentTestingGetRequest.create("Avatar.DomainUser", domainUserId, {}));
    };
    const render = (props?: Partial<AvatarProps>) => {
        const { services } = t;
        return <Avatar domainUser={createDomainUser({})} services={services} {...props}/>;
    };
    const generateExamples = (label: string, props?: () => Omit<Partial<AvatarProps>, "size">) => {
        example(`xsmall, ${label}`, () => {
            return render({
                ...props?.(),
                size: AvatarSize.XSmall,
            });
        });
        example(`small, ${label}`, () => {
            return render({
                ...props?.(),
                size: AvatarSize.Small,
            });
        });
        example(`medium, ${label}`, () => {
            return render({
                ...props?.(),
                size: AvatarSize.Medium,
            });
        });
        example(`large, ${label}`, () => {
            return render({
                ...props?.(),
                size: AvatarSize.Large,
            });
        });
        example(`xlarge, ${label}`, () => {
            return render({
                ...props?.(),
                size: AvatarSize.XLarge,
            });
        });
        example(`huge, ${label}`, () => {
            return render({
                ...props?.(),
                size: AvatarSize.Huge,
            });
        });
        example(`mega, ${label}`, () => {
            return render({
                ...props?.(),
                size: AvatarSize.Mega,
            });
        });
        example("in an AvatarButton", () => {
            return (<AvatarButton aria-label="Do something" avatar={render({ ...props?.() })} services={t.services}/>);
        });
    };
    suite("with initials", () => {
        generateExamples("with initials");
    });
    suite("new avatars, with initials", () => {
        beforeEach(() => {
            t.services.experiments.mockExperimentalFeatureEnabled("dsys_new_avatars", true);
        });
        generateExamples("new avatars, with initials");
    });
    suite("with initials and vacation indicator", () => {
        generateExamples("with initials and vacation indicator", () => {
            return {
                domainUser: createDomainUser({ isCurrentlyOoo: true }),
            };
        });
    });
    suite("with initials on vacation but displayVacationInformation = false", () => {
        generateExamples("with initials and vacation indicator", () => {
            return {
                domainUser: createDomainUser({ isCurrentlyOoo: true }),
                displayVacationInformation: false,
            };
        });
    });
    suite("with photos", () => {
        generateExamples("with photos", () => {
            return {
                domainUser: createDomainUser({
                    photoUrl: "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg",
                }),
            };
        });
    });
    suite("new avatars, with photos", () => {
        beforeEach(() => {
            t.services.experiments.mockExperimentalFeatureEnabled("dsys_new_avatars", true);
        });
        generateExamples("new avatars, with photos", () => {
            return {
                domainUser: createDomainUser({
                    photoUrl: "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg",
                }),
            };
        });
    });
    suite("with photos and vacation indicator", () => {
        generateExamples("with photo and vacation indicator", () => {
            return {
                domainUser: createDomainUser({
                    photoUrl: "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg",
                    isCurrentlyOoo: true,
                }),
            };
        });
    });
    suite("with photos on vacation but displayVacationInformation = false", () => {
        generateExamples("with photo and vacation indicator", () => {
            return {
                domainUser: createDomainUser({
                    photoUrl: "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg",
                    isCurrentlyOoo: true,
                }),
                displayVacationInformation: false,
            };
        });
    });
});
