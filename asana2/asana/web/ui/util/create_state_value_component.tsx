import React from "react";
type StateValueProps<Options, Return> = Options & {
    children: (state: Return) => React.ReactNode;
};
export function createStateValueComponent<Options, Return>(useStateHook: (options: Options) => Return): React.MemoExoticComponent<({ children, ...props }: StateValueProps<Options, Return>) => JSX.Element> {
    const CreateStateValueComponent = ({ children, ...props }: StateValueProps<Options, Return>) => {
        const state = useStateHook(props as Options);
        return <>{children(state)}</>;
    };
    return React.memo(CreateStateValueComponent);
}
