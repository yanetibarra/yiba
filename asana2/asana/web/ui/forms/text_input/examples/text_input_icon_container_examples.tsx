import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { TextInputIconContainer } from "asana/web/ui/forms/text_input/text_input_icon_container";
import { CheckCircleIcon } from "asana/web/ui/icons/check_circle_icon";
import { EyeIcon } from "asana/web/ui/icons/eye_icon";
import { SearchIcon } from "asana/web/ui/icons/search_icon";
import { LoadingIndicator } from "asana/web/ui/loading_indicator/loading_indicator";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "TextInputIconContainer",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("with left icon", () => {
        return (<TextInputIconContainer leftIcon={<SearchIcon />}>
                    <TextInput services={t.services}/>
                </TextInputIconContainer>);
    });
    example("with right icon", () => {
        return (<TextInputIconContainer rightIcon={<CheckCircleIcon />}>
                    <TextInput services={t.services}/>
                </TextInputIconContainer>);
    });
    example("with loading indicator", () => {
        return (<TextInputIconContainer rightIcon={<LoadingIndicator size="small"/>}>
                    <TextInput services={t.services}/>
                </TextInputIconContainer>);
    });
    example("with subtle icon button", () => {
        return (<TextInputIconContainer rightIcon={<SubtleIconButton aria-label="" icon={<EyeIcon />} services={t.services}/>}>
                    <TextInput services={t.services}/>
                </TextInputIconContainer>);
    });
    example("with left and right icons", () => {
        return (<TextInputIconContainer rightIcon={<SubtleIconButton aria-label="" icon={<EyeIcon />} services={t.services}/>} leftIcon={<CheckCircleIcon />}>
                    <TextInput services={t.services}/>
                </TextInputIconContainer>);
    });
    example("with two right icons", () => {
        return (<TextInputIconContainer rightIcon={<SubtleIconButton aria-label="" icon={<EyeIcon />} services={t.services}/>} rightSecondaryIcon={<CheckCircleIcon />}>
                    <TextInput services={t.services}/>
                </TextInputIconContainer>);
    });
    example("with only a rightSecondaryIcon", () => {
        return (<TextInputIconContainer rightSecondaryIcon={<CheckCircleIcon />}>
                    <TextInput services={t.services}/>
                </TextInputIconContainer>);
    });
    example("with left icon and two right icons", () => {
        return (<TextInputIconContainer leftIcon={<CheckCircleIcon />} rightIcon={<SubtleIconButton aria-label="" icon={<EyeIcon />} services={t.services}/>} rightSecondaryIcon={<CheckCircleIcon />}>
                    <TextInput services={t.services}/>
                </TextInputIconContainer>);
    });
    example("using function-as-children implementation", () => {
        return (<TextInputIconContainer leftIcon={<CheckCircleIcon />} rightIcon={<SubtleIconButton aria-label="" icon={<EyeIcon />} services={t.services}/>} rightSecondaryIcon={<CheckCircleIcon />}>
                    {injectedClassName => (<TextInput className={injectedClassName} services={t.services}/>)}
                </TextInputIconContainer>);
    });
});
