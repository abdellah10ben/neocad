import TabsView from "./Tabs.View";
import React from "react";

const Tabs = ({indexValue, setIndexValue, components}) => {
    const handleChange = (event, newValue) => {
        setIndexValue(newValue);
    };
    return <TabsView value={indexValue} handleChange={handleChange} components={components}/>
}

export default Tabs;