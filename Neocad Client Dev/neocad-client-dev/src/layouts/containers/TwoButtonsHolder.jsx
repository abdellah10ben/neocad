import {Box} from "@mui/material";

const styles = {
    mainContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-around",
        padding: "5px",
        paddingTop: "10px"
    }
}

const TwoButtonsHolder = ({firstChild, secondChild}) => {
    return (
        <Box sx={styles.mainContainer}>
            <Box>
                {firstChild}
            </Box>
            <Box>
                {secondChild}
            </Box>

        </Box>
    )
}

export default TwoButtonsHolder;