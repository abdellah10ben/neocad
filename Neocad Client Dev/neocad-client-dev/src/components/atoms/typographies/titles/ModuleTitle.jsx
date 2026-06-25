import {Typography} from "@mui/material";

const style = {
    fontWeight: "Medium",
    fontSize: 26
}

const ModuleTitle = ({child}) => {
    return (
        <Typography component="h2" sx={style}>{child}</Typography>
    )
}

export default ModuleTitle;