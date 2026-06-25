import TabsView from "./Tabs.View";
import React from "react";

const Tabs = ({data, indexValue, setIndexValue, children}) => {
    const handleChange = (event, newValue) => {
        setIndexValue(newValue);
    };
    return <TabsView value={indexValue} handleChange={handleChange} data={data} children={children}/>
}

export default Tabs;