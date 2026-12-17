import type {TabItem} from '../useTabs';

import {Card, Tab, TabList, TextArea} from '@gravity-ui/uikit';
import '@gravity-ui/markdown-editor/styles/yc-table.css';

export type OutputAreaProps = {
    handleSelectTab: (active: string) => void;
    tabItems: TabItem[];
    tabActive: string;

    handleInputChange?: (input: string) => void;
    output: string;
};

function OutputArea(props: OutputAreaProps) {
    const {output, tabItems, tabActive, handleSelectTab, handleInputChange = () => {}} = props;

    return (
        <div className="output">
            <div>
                <TabList onUpdate={handleSelectTab} value={tabActive} className="area__tabs">
                    {tabItems.map(({id, title}) => (
                        <Tab key={id} value={id}>
                            {title}
                        </Tab>
                    ))}
                </TabList>
            </div>
            <div>
                {tabActive === 'preview' ? (
                    <Card size="m" className="yfm area__yfm">
                        <div
                            dangerouslySetInnerHTML={{__html: output}}
                            className="area__card"
                        ></div>
                    </Card>
                ) : (
                    <TextArea onUpdate={handleInputChange} value={output} size="l" />
                )}
            </div>
        </div>
    );
}

export {OutputArea};
export default {OutputArea};
