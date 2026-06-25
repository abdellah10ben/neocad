import React from "react";
import {Box, Tab, Tabs} from "@mui/material";

function TabPanel(props) {
    const { children, value, index, ...other } = props;
    return (
        <Box
            sx={{height: "70vh", width: "100%"}}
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
        </Box>
    );
}

function a11yProps(index) {
    return {
        id: `tab-${index}`,
        'aria-controls': `tab-panel-${index}`,
    };
}

const TabsView = ({value, handleChange, components}) => {
    return (
        <Box sx={{ width: '100%', height: "100%", display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <Tabs value={value} onChange={handleChange} aria-label="tabs">
                {components?.map((element, index) => <Tab key={index} label={element.title} {...a11yProps(index)}/>)}
            </Tabs>
            {components?.map((element, index) => <TabPanel key={index} value={value} index={index}>{element.component}</TabPanel>)}
        </Box>
    )
}

export default TabsView;