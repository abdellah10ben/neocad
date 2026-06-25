import React from "react";
import {Box, Tab, Tabs} from "@mui/material";


function TabPanel(props) {
    const { children, value, index, ...other } = props;
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && (
                <>
                    {children}
                </>
            )}
        </div>
    );
}

function a11yProps(index) {
    return {
        id: `tab-${index}`,
        'aria-controls': `tab-panel-${index}`,
    };
}

const TabsView = ({value, data, handleChange, children}) => {
    return (
        <Box sx={{ width: '100%' }}>
            <Box>
                <Tabs value={value} onChange={handleChange} aria-label="tabs">
                    {data?.map((element, index) => <Tab key={index} label={element.name} {...a11yProps(index)}/>)}
                </Tabs>
            </Box>
            {data?.map((element, index) => <TabPanel key={index} value={value} index={index}>{children}</TabPanel>)}
        </Box>
    )
}

export default TabsView;