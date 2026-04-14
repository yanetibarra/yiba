import { type PageHeaderChipButtonProps, PageHeaderChipButton, } from "asana/web/ui/page_headers/chip_button/page_header_chip_button";
import * as Enzyme from "enzyme";
export const shallowRender = (props: Partial<PageHeaderChipButtonProps>): Enzyme.ShallowWrapper<any, any> => Enzyme.shallow(render(props));
export const render = (props: Partial<PageHeaderChipButtonProps>): JSX.Element => {
    return (<PageHeaderChipButton a11yHint="test a11yhint" isExpanded={false} onClick={() => { }} chip="CHIP" services={props.services!} {...props}/>);
};
