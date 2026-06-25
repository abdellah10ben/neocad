import {Box} from "@mui/material";

const styles = {
    container: {
        padding: "15px",
        width: "100%",
    },
    form: {
        display: 'flex',
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        margin: "auto",
        paddingTop: "25px",
        width: "90%"
    }
}

const ProfileWrapper = ({title, body}) => {
    return (
        <Box sx={styles.container}>
            {title}
            <Box sx={styles.form}>
                {body}
            </Box>
        </Box>
    )
}

export default ProfileWrapper;