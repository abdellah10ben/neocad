import {Box} from "@mui/material";

const styles = {
    mainContainer: {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: "5px",
    },
    secondaryContainer: {
        width: "48%"
    }
}

const TwoFieldsRow = ({firstChild, secondChild}) => {
    return (
        <Box sx={styles.mainContainer}>
            <Box sx={styles.secondaryContainer}>
                {firstChild}
            </Box>
            <Box sx={styles.secondaryContainer}>
                {secondChild}
            </Box>
        </Box>
    )
}

export default TwoFieldsRow;