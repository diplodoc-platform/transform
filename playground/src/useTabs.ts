import type {ReactNode} from 'react';

import {useState} from 'react';

export type TabItem = {id: string; title: ReactNode};

export type UseTabsParameters = {
    items: TabItem[];
    initial: string;
    onSetActive?: (active: string) => void;
};

function useTabs(parameters: UseTabsParameters): [TabItem[], string, (a: string) => void] {
    const {items, initial, onSetActive} = parameters;

    const [active, setTabActive] = useState(initial);

    const handleSetTabActive = (value: string) => {
        setTabActive(value);

        if (onSetActive) {
            onSetActive(value);
        }
    };

    return [items, active, handleSetTabActive];
}

export {useTabs};
export default {useTabs};
