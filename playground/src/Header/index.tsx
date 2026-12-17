import type {TabItem} from '../useTabs';

import {Tab, TabList} from '@gravity-ui/uikit';

import './header.scss';

type HeaderProps = {
    activeTab: string;
    items: TabItem[];
    handleSetInputAreaTabActive: (active: string) => void;
};

function Header({activeTab, items, handleSetInputAreaTabActive}: HeaderProps) {
    return (
        <div className="header">
            <div className="wrapper">
                <TabList
                    className="header__tabs"
                    value={activeTab}
                    onUpdate={handleSetInputAreaTabActive}
                >
                    {items.map(({id, title}) => (
                        <Tab key={id} value={id}>
                            {title}
                        </Tab>
                    ))}
                </TabList>
            </div>
        </div>
    );
}

export default Header;
