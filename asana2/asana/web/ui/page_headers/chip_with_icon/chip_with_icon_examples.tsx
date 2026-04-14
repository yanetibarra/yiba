import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { LinkIcon } from "asana/web/ui/icons/link_icon";
import { ChipWithIconStyle, ChipWithIcon, } from "asana/web/ui/page_headers/chip_with_icon/chip_with_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ChipWithIcon",
}, s => s, _t => {
    example("rendered as chip", () => {
        return (<ChipWithIcon icon={<LinkIcon />} color={ColorHelpers.colorStyles.None} style={ChipWithIconStyle.Chip} colorMode={ColorHelpers.colorModes.None}/>);
    });
    example("rendered as icon", () => {
        return (<ChipWithIcon icon={<LinkIcon />} color={ColorHelpers.colorStyles.None} style={ChipWithIconStyle.Icon} colorMode={ColorHelpers.colorModes.None}/>);
    });
    example("chip style with color as magenta", () => {
        return (<ChipWithIcon icon={<LinkIcon />} color={ColorHelpers.colorStyles.Magenta} style={ChipWithIconStyle.Chip} colorMode={ColorHelpers.colorModes.None}/>);
    });
    example("icon style with color as magenta", () => {
        return (<ChipWithIcon icon={<LinkIcon />} color={ColorHelpers.colorStyles.Magenta} style={ChipWithIconStyle.Icon} colorMode={ColorHelpers.colorModes.None}/>);
    });
});
