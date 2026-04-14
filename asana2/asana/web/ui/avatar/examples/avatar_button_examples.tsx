import * as DomainUserTesting from "asana/web/data_setup_testing/domain_user_testing";
import { asanaServiceSet } from "asana/web/test_mocks/asana_service_set/asana_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { type AvatarButtonProps, AvatarButton } from "asana/web/ui/avatar/avatar_button";
import { AvatarPlaceholder } from "asana/web/ui/avatar/avatar_placeholder";
import { CountAvatar } from "asana/web/ui/avatar/count_avatar";
import cx from "asana/web/ui/util/class_names";
import { AvatarSize, type AvatarProps, Avatar } from "luna-ui/src/components/avatar/avatar";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
examplesSuite({
    name: "AvatarButton",
    category: "Sol avatars",
}, s => s.install(serverAndDatastore).install(asanaServiceSet), t => {
    const renderAvatar = (props?: Partial<AvatarProps>) => {
        const { services } = t;
        const domainUser = DomainUserTesting.createCurrentDomainUserProjection({
            services,
        });
        return (<Avatar className="AvatarButtonExamples-avatar" domainUser={domainUser} services={services} {...props}/>);
    };
    const render = (props?: Partial<React.PropsWithChildren<AvatarButtonProps>>) => {
        const { services } = t;
        return (<div className={cx({
                "AvatarButtonExamples--inverseTheme": !!props?.isInverse,
                "AvatarButtonExamples--disabledTheme": !!props?.isDisabled,
            })}>
                    <AvatarButton aria-label="Do a thing" avatar={renderAvatar()} onClick={Functions.noop} services={services} {...props}/>
                </div>);
    };
    example("small, with initials", () => {
        return render({
            avatar: renderAvatar({ size: AvatarSize.Small }),
        });
    });
    example("medium, with initials", () => {
        return render({
            avatar: renderAvatar({ size: AvatarSize.Medium }),
        });
    });
    example("large, with initials", () => {
        return render({
            avatar: renderAvatar({ size: AvatarSize.Large }),
        });
    });
    example("xlarge, with initials", () => {
        return render({
            avatar: renderAvatar({ size: AvatarSize.XLarge }),
        });
    });
    example("huge, with initials", () => {
        return render({
            avatar: renderAvatar({ size: AvatarSize.Huge }),
        });
    });
    example("mega, with initials", () => {
        return render({
            avatar: renderAvatar({ size: AvatarSize.Mega }),
        });
    });
    example("xmega, with initials", () => {
        return render({
            avatar: renderAvatar({ size: AvatarSize.XMega }),
        });
    });
    example("with placeholder avatar", () => {
        return render({
            avatar: <AvatarPlaceholder services={t.services}/>,
        });
    });
    example("with count avatar", () => {
        return render({
            avatar: <CountAvatar totalCount={16} services={t.services}/>,
        });
    });
    example("with a small non-circular count avatar", () => {
        return render({
            avatar: (<CountAvatar size="small" totalCount={12345} maxCount={100000} services={t.services}/>),
        });
    });
    example("with a large non-circular count avatar", () => {
        return render({
            avatar: (<CountAvatar size="large" totalCount={12345} maxCount={100000} services={t.services}/>),
        });
    });
    example("inverse, with initials", () => {
        return render({
            isInverse: true,
            avatar: renderAvatar({ size: AvatarSize.Medium }),
        });
    });
    example("inverse, with count avatar", () => {
        return render({
            isInverse: true,
            avatar: <CountAvatar isInverse totalCount={16} services={t.services}/>,
        });
    });
    example("medium, is disabled", () => {
        return render({
            avatar: renderAvatar({ size: AvatarSize.Medium }),
            isDisabled: true,
        });
    });
});
